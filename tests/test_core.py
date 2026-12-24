import contextlib
import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
from PIL import Image
from yz_asset_toolkit.core import atlas, generate, validate
from yz_asset_toolkit.__main__ import main


class CoreTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name) / 'demo'
        generate(self.root)

    def test_valid(self):
        self.assertTrue(validate(self.root)['ok'])
        self.assertEqual(validate(self.root)['valid'], 8)

    def test_atlas(self):
        out = self.root / 'atlas.png'
        self.assertEqual(atlas(self.root, out)['width'], 512)
        with Image.open(out) as im:
            self.assertEqual(im.size, (512, 64))
        with self.assertRaises(FileExistsError):
            atlas(self.root, out)

    def test_missing(self):
        (self.root / 'frames/001.png').unlink()
        self.assertFalse(validate(self.root)['ok'])
        with self.assertRaises(ValueError):
            atlas(self.root, self.root / 'atlas.png')

    def test_wrong_size(self):
        Image.new('RGBA', (8, 8), 'red').save(self.root / 'frames/002.png')
        self.assertFalse(validate(self.root)['ok'])

    def test_transparent(self):
        Image.new('RGBA', (64, 64)).save(self.root / 'frames/002.png')
        self.assertFalse(validate(self.root)['ok'])

    def test_bad_png_crc_is_structured_failure(self):
        path = self.root / 'frames/000.png'
        raw = bytearray(path.read_bytes())
        pos = 8
        while pos < len(raw):
            size = int.from_bytes(raw[pos:pos+4], 'big')
            if raw[pos+4:pos+8] == b'IDAT':
                raw[pos+8+size] ^= 1
                break
            pos += size+12
        else:
            self.fail('synthetic PNG must have IDAT data')
        path.write_bytes(raw)
        report = validate(self.root)
        self.assertFalse(report['ok'])
        self.assertEqual(report['valid'], 7)
        self.assertEqual(report['errors'][0]['frame'], 0)
        output = self.root / 'atlas.png'
        with self.assertRaises(ValueError):
            atlas(self.root, output)
        self.assertFalse(output.exists())
        with contextlib.redirect_stdout(io.StringIO()) as stdout:
            self.assertEqual(main(['validate', str(self.root)]), 1)
        self.assertFalse(json.loads(stdout.getvalue())['ok'])

    def test_invalid_manifest(self):
        p = self.root / 'manifest.json'
        m = json.loads(p.read_text())
        m['frames'] = True
        p.write_text(json.dumps(m))
        with self.assertRaises(ValueError):
            validate(self.root)

    def test_no_overwrite(self):
        with self.assertRaises(FileExistsError):
            generate(self.root)

    def test_repeatable(self):
        other = self.root.parent / 'other'
        generate(other)
        self.assertEqual((self.root / 'frames/000.png').read_bytes(), (other / 'frames/000.png').read_bytes())

    def test_network_guard(self):
        with patch('socket.socket', side_effect=AssertionError('network disabled')):
            self.assertTrue(validate(self.root)['ok'])
            atlas(self.root, self.root / 'offline.png')

    def test_cli_failure(self):
        self.assertEqual(main(['validate', str(self.root / 'missing')]), 1)


if __name__ == '__main__':
    unittest.main()
