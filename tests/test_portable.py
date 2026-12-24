import hashlib
import importlib.util
from pathlib import Path
import tempfile
import unittest
import zipfile

spec = importlib.util.spec_from_file_location('portable', Path(__file__).resolve().parents[1] / 'packaging/build_portable.py')
portable = importlib.util.module_from_spec(spec)
spec.loader.exec_module(portable)


class PortableTests(unittest.TestCase):
    def test_reproducible_archive_and_checksums(self):
        with tempfile.TemporaryDirectory() as d:
            root = Path(d)
            for folder in ('studio','installer'):
                (root/folder).mkdir()
                (root/folder/'index.html').write_text('<!doctype html><p>'+folder+'</p>', encoding='utf8')
            for name in ('LICENSE','NOTICE.md'):
                (root/name).write_text('synthetic license fixture', encoding='utf8')
            a=portable.build(root/'a.zip',root)
            b=portable.build(root/'b.zip',root)
            self.assertEqual(a.read_bytes(),b.read_bytes())
            with zipfile.ZipFile(a) as z:
                self.assertIsNone(z.testzip())
                self.assertEqual(set(z.namelist()), {'OPEN-STUDIO.html','INSTALL-IN-GAME.html','START-HERE.txt','SHA256SUMS.txt','LICENSE','NOTICE.md'})
                for line in z.read('SHA256SUMS.txt').decode().splitlines():
                    digest,name=line.split('  ',1)
                    self.assertEqual(hashlib.sha256(z.read(name)).hexdigest(),digest)
                self.assertEqual(z.read('OPEN-STUDIO.html'), (root/'studio/index.html').read_bytes())
            with self.assertRaises(FileExistsError): portable.build(a,root)
