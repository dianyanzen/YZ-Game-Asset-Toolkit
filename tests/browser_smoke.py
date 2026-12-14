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
    page.locator('[data-workspace=all]').click()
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
    # Timeline edits and persistence round trip across a new offline page.
    page.locator('#next').click()
    page.locator('#left').click()
    expect(page.locator('#frameLabel')).to_have_text('1 / 2')
    assert page.locator('#preview').evaluate('(c)=>Array.from(c.getContext("2d").getImageData(0,0,1,1).data)') == [0,0,255,255]
    page.locator('#duplicate').click()
    expect(page.locator('#frameLabel')).to_have_text('2 / 3')
    page.locator('#remove').click()
    expect(page.locator('#frameLabel')).to_have_text('2 / 2')
    page.locator('#fps').fill('12')
    with page.expect_download() as d:
        page.locator('#save').click()
    d.value.save_as(tmp / 'animation.yz.json')
    saved = json.loads((tmp / 'animation.yz.json').read_text())
    assert saved['fps'] == 12 and saved['position'] == 1 and len(saved['images']) == 2
    page.reload()
    page.set_content((root / 'studio/index.html').read_text(encoding='utf-8'))
    page.locator('[data-workspace=all]').click()
    expect(page.locator('#save')).to_be_disabled()
    page.locator('#projectFile').set_input_files(tmp / 'animation.yz.json')
    page.locator('#restore').click()
    expect(page.locator('#status')).to_contain_text('Project reopened: 2')
    expect(page.locator('#fps')).to_have_value('12')
    expect(page.locator('#frameLabel')).to_have_text('2 / 2')
    assert page.locator('#preview').evaluate('(c)=>Array.from(c.getContext("2d").getImageData(0,0,1,1).data)') == [255,0,0,255]
    page.locator('#prev').click()
    assert page.locator('#preview').evaluate('(c)=>Array.from(c.getContext("2d").getImageData(0,0,1,1).data)') == [0,0,255,255]
    saved['images'][0] = 'https://example.invalid/frame.png'
    (tmp / 'bad.json').write_text(json.dumps(saved))
    page.locator('#projectFile').set_input_files(tmp / 'bad.json')
    page.locator('#restore').click()
    expect(page.locator('#status')).to_contain_text('Invalid project frame')
    expect(page.locator('#frameLabel')).to_have_text('1 / 2')
    with page.expect_download() as d:
        page.locator('#png').click()
    d.value.save_as(tmp / 'reopened.png')
    with Image.open(tmp / 'reopened.png') as im:
        assert im.size == (64, 32) and im.getpixel((0, 0)) == (0, 0, 255, 255) and im.getpixel((32, 0)) == (255, 0, 0, 255)
    assert not errors, errors
    assert not remote, remote
    print('PASS: offline browser, generation, preview controls, PNG + JSON export, ordered import, transparent rejection, size limit, mobile width, no remote requests or page errors; timeline and project round trip passed')
    browser.close()
