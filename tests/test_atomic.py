import hashlib
import json
import os
from pathlib import Path
import tempfile
import subprocess
import sys
import stat
from types import SimpleNamespace
import unittest
from unittest.mock import patch

from PIL import Image, ImageDraw
from yz_asset_toolkit.atomic import validate_atomic, MAX_ASSETS, reject_link
from yz_asset_toolkit.__main__ import main


class AtomicTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.assets = [self.asset('hero', 0, 'red'), self.asset('hero', 1, 'green')]

    def asset(self, owner, frame, color):
        name = f'{owner}-{frame}.png'
        path = self.root/name
        with Image.new('RGBA', (16, 16)) as im:
            ImageDraw.Draw(im).rectangle((3, 4, 8, 13), fill=color)
            im.save(path)
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        return dict(id=f'{owner}-{frame}', owner=owner, variant='default',
                    action='walk', direction='south', frame=frame,
                    source=name, runtime=name, source_sha256=digest, runtime_sha256=digest,
                    canvas=[16, 16], alpha_bounds=[3, 4, 9, 14],
                    display_size=[8, 8], pivot=[8, 14], offset=[0, 0],
                    collision=[-2, -1, 4, 2], hotspot=None, depth_anchor=[0, 0],
                    provenance='Original synthetic QA sample', review_status='candidate')

    def write(self):
        (self.root/'atomic.json').write_text(json.dumps(dict(schema=1, mode='atomic', assets=self.assets)), encoding='utf-8')

    def test_valid_and_offline(self):
        self.write()
        before = {p.name: p.read_bytes() for p in self.root.iterdir()}
        with patch('socket.socket', side_effect=AssertionError('network disabled')):
            result = validate_atomic(self.root)
        self.assertEqual((result['ok'], result['valid'], result['files']), (True, 2, 2))
        self.assertEqual(before, {p.name: p.read_bytes() for p in self.root.iterdir()})
        self.assertEqual(main(['atomic-validate', str(self.root)]), 0)

    def test_duplicate_id_and_slot(self):
        self.assets[1]['id'] = self.assets[0]['id']
        self.write()
        self.assertFalse(validate_atomic(self.root)['ok'])
        self.assets[1]['id'] = 'other'
        self.assets[1]['frame'] = 0
        self.write()
        self.assertFalse(validate_atomic(self.root)['ok'])

    def test_duplicate_path(self):
        self.assets[1]['source'] = self.assets[0]['source']
        self.write()
        self.assertFalse(validate_atomic(self.root)['ok'])

    def test_cross_owner_identical_bytes(self):
        self.assets.append(self.asset('other', 0, 'red'))
        self.write()
        result = validate_atomic(self.root)
        self.assertFalse(result['ok'])
        self.assertIn('across owners', result['errors'][-1]['error'])

    def test_forbidden_atlas_and_crop(self):
        for field in ('atlas', 'crop', 'sheetRect'):
            self.assets[0][field] = [0, 0, 8, 8]
            self.write()
            self.assertFalse(validate_atomic(self.root)['ok'])
            del self.assets[0][field]

    def test_path_traversal_and_portability(self):
        for path in ('../secret.png', 'C:/secret.png', 'a\\b.png', '/a.png', 'NUL.png'):
            self.assets[0]['source'] = path
            self.write()
            self.assertFalse(validate_atomic(self.root)['ok'])

    def test_hash_pivot_bounds(self):
        entry = self.assets[0]
        for field, invalid in (('runtime_sha256', '0'*64), ('pivot', [17, 0]),
                               ('alpha_bounds', [0, 0, 1, 1]), ('display_size', [0, 8]),
                               ('canvas', [True, 16])):
            before = entry[field]
            entry[field] = invalid
            self.write()
            self.assertFalse(validate_atomic(self.root)['ok'])
            entry[field] = before

    def test_source_separate_runtime(self):
        item = self.assets[0]
        p = self.root/'master.png'
        Image.new('RGBA', (32, 32), 'blue').save(p)
        item['source'] = p.name
        item['source_sha256'] = hashlib.sha256(p.read_bytes()).hexdigest()
        self.write()
        self.assertEqual(validate_atomic(self.root)['files'], 3)
        self.assertTrue(validate_atomic(self.root)['ok'])

    def test_hardlink(self):
        p = self.root/self.assets[0]['source']
        try:
            os.link(p, self.root/'alias.png')
        except OSError as exc:
            self.skipTest(str(exc))
        self.write()
        self.assertFalse(validate_atomic(self.root)['ok'])

    def test_invalid_apng(self):
        item = self.assets[0]
        p = self.root/item['runtime']
        with Image.new('RGBA', (16, 16), 'red') as a, Image.new('RGBA', (16, 16), 'green') as b:
            a.save(p, save_all=True, append_images=[b])
        digest = hashlib.sha256(p.read_bytes()).hexdigest()
        item['source_sha256'] = item['runtime_sha256'] = digest
        self.write()
        self.assertFalse(validate_atomic(self.root)['ok'])

    def test_transparent_and_wrong_format(self):
        p = self.root/self.assets[0]['runtime']
        for mode in ('RGBA', 'RGB'):
            Image.new(mode, (16, 16)).save(p)
            digest = hashlib.sha256(p.read_bytes()).hexdigest()
            self.assets[0]['source_sha256'] = self.assets[0]['runtime_sha256'] = digest
            self.write()
            self.assertFalse(validate_atomic(self.root)['ok'])

    def test_manifest_limits_and_duplicate_keys(self):
        path = self.root/'atomic.json'
        path.write_text('{"schema":1,"schema":1,"mode":"atomic","assets":[]}')
        with self.assertRaises(ValueError):
            validate_atomic(self.root)
        self.assets = self.assets * (MAX_ASSETS + 1)
        self.write()
        with self.assertRaises(ValueError):
            validate_atomic(self.root)

    def test_file_and_pixel_budgets(self):
        self.write()
        with patch('yz_asset_toolkit.atomic.MAX_FILE', 8):
            self.assertFalse(validate_atomic(self.root)['ok'])
        with patch('yz_asset_toolkit.atomic.MAX_TOTAL', 100):
            self.assertFalse(validate_atomic(self.root)['ok'])
        with patch('yz_asset_toolkit.atomic.MAX_PIXELS', 64):
            self.assertFalse(validate_atomic(self.root)['ok'])

    def test_corrupt_png_and_cli_error(self):
        p = self.root/self.assets[0]['runtime']
        p.write_bytes(p.read_bytes()[:40])
        self.write()
        self.assertFalse(validate_atomic(self.root)['ok'])
        self.assertEqual(main(['atomic-validate', str(self.root)]), 1)

    def test_symlink(self):
        link = self.root/'alias.png'
        try:
            link.symlink_to(self.root/self.assets[0]['source'])
        except OSError as exc:
            self.skipTest('symbolic link unavailable on this platform: ' + str(exc))
        self.assets[1]['source'] = 'alias.png'
        self.write()
        self.assertFalse(validate_atomic(self.root)['ok'])

    def test_module_cli_actual_exit_and_json(self):
        self.write()
        command = [sys.executable, '-m', 'yz_asset_toolkit', 'atomic-validate', str(self.root)]
        result = subprocess.run(command, capture_output=True, text=True, check=False, timeout=15)
        self.assertEqual(result.returncode, 0, result.stderr)
        report = json.loads(result.stdout)
        self.assertEqual((report['valid'], report['files'], report['bytes_read']), (2, 2, sum((self.root/a['runtime']).stat().st_size for a in self.assets)))
        self.assets[0]['runtime_sha256'] = '0'*64
        self.write()
        result = subprocess.run(command, capture_output=True, text=True, check=False, timeout=15)
        self.assertEqual(result.returncode, 1, result.stderr)
        self.assertFalse(json.loads(result.stdout)['ok'])

    def test_reparse_metadata_guard(self):
        for mode, attrs in ((stat.S_IFLNK, 0), (stat.S_IFDIR, 0x400)):
            with self.subTest(mode=mode, attrs=attrs), self.assertRaises(ValueError):
                reject_link(SimpleNamespace(st_mode=mode, st_file_attributes=attrs))
