import hashlib
import importlib.util
from pathlib import Path
import tempfile
import unittest
import zipfile
from yz_asset_toolkit.credentials import Vault

spec = importlib.util.spec_from_file_location('verified_zip', Path(__file__).resolve().parents[1] / 'setup/verified_zip.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class PackageTests(unittest.TestCase):
    def test_safe_install_and_overwrite(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            archive = root / 'package.zip'
            with zipfile.ZipFile(archive, 'w') as z:
                z.writestr('app/readme.txt', 'test')
            digest = hashlib.sha256(archive.read_bytes()).hexdigest()
            out = root / 'install'
            with self.assertRaises(ValueError): module.install_zip(archive, out, digest)
            with self.assertRaises(ValueError): module.install_zip(archive, out, '0'*64, approved=True)
            self.assertFalse(out.exists())
            module.install_zip(archive, out, digest, approved=True)
            self.assertEqual((out / 'app/readme.txt').read_text(), 'test')
            with self.assertRaises(FileExistsError): module.install_zip(archive, out, digest, approved=True)

    def test_unsafe_archives(self):
        for names in (['../escape'], ['/absolute'], ['CON.txt'], ['a','A'], ['a','a/b'], ['C:/x'], ['a\\b']):
            with self.subTest(names=names), tempfile.TemporaryDirectory() as d:
                root = Path(d); archive = root / 'bad.zip'
                with zipfile.ZipFile(archive, 'w') as z:
                    for name in names:
                        entry = zipfile.ZipInfo(name)
                        entry.filename = name  # Preserve hostile raw names on Windows.
                        z.writestr(entry, 'bad')
                with self.assertRaises(ValueError): module.install_zip(archive, root/'out', hashlib.sha256(archive.read_bytes()).hexdigest(), approved=True)
                self.assertFalse((root/'out').exists())

    def test_untrusted_vault_rejected(self):
        with self.assertRaises(RuntimeError): Vault(object())

    def test_vault_mock_roundtrip_and_redaction(self):
        class Backend:
            def set_password(self, service, account, value): self.value = value
            def get_password(self, service, account): return self.value
            def delete_password(self, service, account): self.value = None
        Backend.__module__ = 'keyring.backends.Windows'
        Backend.__name__ = 'WinVaultKeyring'
        backend = Backend(); vault = Vault(backend)
        vault.save('gemini', 'fake-secret'); self.assertEqual(vault.get('gemini'), 'fake-secret')
        vault.delete('gemini'); self.assertIsNone(vault.get('gemini'))
        with self.assertRaises(ValueError): vault.save('../bad', 'fake-secret')
        def broken(*args): raise ValueError('fake-secret')
        backend.set_password = broken
        with self.assertRaisesRegex(RuntimeError, '^Credential storage failed$'): vault.save('gemini', 'fake-secret')
