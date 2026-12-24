"""Optional OS credential-store adapter. No plaintext storage fallback."""
import re

SERVICE = 'YZ-Creator-Studio'
ALLOWED = {'keyring.backends.Windows.WinVaultKeyring', 'keyring.backends.macOS.Keyring', 'keyring.backends.SecretService.Keyring'}


class Vault:
    def __init__(self, backend):
        name = type(backend).__module__ + '.' + type(backend).__name__
        if name not in ALLOWED:
            raise RuntimeError('Supported OS credential store unavailable')
        self._backend = backend

    @staticmethod
    def _account(provider):
        if not isinstance(provider, str) or not re.fullmatch(r'[a-z0-9_-]{1,48}', provider):
            raise ValueError('Invalid provider name')
        return provider

    def save(self, provider, secret):
        account = self._account(provider)
        if not isinstance(secret, str) or not 8 <= len(secret) <= 512 or any(ord(c) < 32 for c in secret):
            raise ValueError('Invalid credential')
        try:
            self._backend.set_password(SERVICE, account, secret)
        except Exception:
            raise RuntimeError('Credential storage failed') from None

    def get(self, provider):
        account = self._account(provider)
        try:
            return self._backend.get_password(SERVICE, account)
        except Exception:
            raise RuntimeError('Credential retrieval failed') from None

    def delete(self, provider):
        account = self._account(provider)
        try:
            self._backend.delete_password(SERVICE, account)
        except Exception:
            raise RuntimeError('Credential removal failed') from None


def open_vault():
    try:
        import keyring
        return Vault(keyring.get_keyring())
    except Exception:
        raise RuntimeError('Supported OS credential store unavailable') from None
