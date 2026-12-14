"""Pending real-browser regression for the new engine export panel."""
import io
import json
import os
from pathlib import Path
import tempfile
import zipfile
from PIL import Image
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
    tmp = Path(tmp)
    options = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
    browser = p.chromium.launch(**options)
    context = browser.new_context(offline=True, accept_downloads=True)
    page = context.new_page()
    errors, requests = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: requests.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.set_content((root / 'studio/index.html').read_text(encoding='utf-8'))
    page.locator('[data-workspace=all]').click()
    expect(page.locator('#engineZip')).to_be_disabled()
    page.locator('#quickStart').click()
    for engine, expected in [('phaser','phaser-config.json'),('godot','animation.tres'),('unity','unity-frames.json')]:
        page.locator('#exportEngine').select_option(engine)
        with page.expect_download() as d:
            page.locator('#engineZip').click()
        dest = tmp / (engine + '.zip')
        d.value.save_as(dest)
        with zipfile.ZipFile(dest) as archive:
            assert archive.testzip() is None
            assert set(archive.namelist()) == {'atlas.png','metadata.json',expected,'START-HERE.txt'}
            meta = json.loads(archive.read('metadata.json'))
            assert meta['frames'] == 8
            with Image.open(io.BytesIO(archive.read('atlas.png'))) as image:
                assert image.size == (512,64)
            if engine == 'phaser':
                assert len(json.loads(archive.read(expected))['animation']['frames']) == 8
            elif engine == 'godot':
                assert archive.read(expected).count(b'[sub_resource') == 8
            else:
                assert len(json.loads(archive.read(expected))['frames']) == 8
    page.locator('#applyProfile').click()
    expect(page.locator('#status')).to_contain_text('Existing frames are unchanged')
    assert not errors, errors
    assert not requests, requests
    browser.close()
print('PASS: visual engine export, ZIP contents, device advice, no remote requests')
