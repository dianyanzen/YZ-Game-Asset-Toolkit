"""Developer smoke test; requires Playwright and a locally installed Chromium."""
import json
import os
from pathlib import Path
import tempfile
from PIL import Image
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
    tmp = Path(tmp)
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH', '/usr/bin/chromium'), args=['--no-sandbox'])
    context = browser.new_context(offline=True, accept_downloads=True, viewport={'width': 390, 'height': 844})
    page = context.new_page()
    errors, remote = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: remote.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    # File navigation is blocked by the development container browser policy.
    page.set_content((root / 'studio/index.html').read_text(encoding='utf-8'))
    expect(page.locator('#png')).to_be_disabled()
    page.locator('#generate').click()
    expect(page.locator('#status')).to_contain_text('Valid: 8')
    page.locator('#play').click()
    page.locator('#pause').click()
    with page.expect_download() as d:
        page.locator('#png').click()
    d.value.save_as(tmp / 'atlas.png')
    with Image.open(tmp / 'atlas.png') as im:
        assert im.size == (512, 64)
    with page.expect_download() as d:
        page.locator('#json').click()
    d.value.save_as(tmp / 'metadata.json')
    assert json.loads((tmp / 'metadata.json').read_text())['frames'] == 8
    Image.new('RGBA', (32, 32), 'red').save(tmp / '001.png')
    Image.new('RGBA', (32, 32), 'blue').save(tmp / '002.png')
    page.locator('#files').set_input_files([tmp / '002.png', tmp / '001.png'])
    page.locator('#import').click()
    expect(page.locator('#status')).to_contain_text('Valid: 2')
    assert page.locator('#preview').evaluate('(c)=>Array.from(c.getContext("2d").getImageData(0,0,1,1).data)') == [255,0,0,255]
    Image.new('RGBA', (32, 32)).save(tmp / '003.png')
    page.locator('#files').set_input_files([tmp / '003.png'])
    page.locator('#import').click()
    expect(page.locator('#status')).to_contain_text('Fully transparent')
    assert page.locator('#preview').evaluate('(c)=>c.width') == 32
    page.locator('#size').fill('513')
    page.locator('#generate').click()
    expect(page.locator('#status')).to_contain_text('integer from 8 to 512')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    assert not errors, errors
    assert not remote, remote
    print('PASS: offline browser, generation, preview controls, PNG + JSON export, ordered import, transparent rejection, size limit, mobile width, no remote requests or page errors')
    browser.close()
