"""FPS history regression. Run on reviewed Studio HTML with Playwright Chromium."""
from pathlib import Path
import json
import os
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
html = Path(os.environ.get('YZ_STUDIO_HTML', str(root / 'studio/index.html')))
with sync_playwright() as p:
    options = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
    if os.environ.get('YZ_ISOLATED_DEV_NO_SANDBOX') == '1':
        options['args'] = ['--no-sandbox']
    browser = p.chromium.launch(**options)
    context = browser.new_context(offline=True)
    page = context.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.set_content(html.read_text(encoding='utf-8'))
    page.locator('#quickStart').click()
    page.locator('[data-workspace=animation]').click()
    page.locator('#fps').fill('6')
    before = page.evaluate('frames.map(f=>f.toDataURL())')
    other = {'format':'yz-sprite-project','version':1,'fps':14,'source':'procedural','position':1,'images':before[:3]}
    page.locator('#projectFile').set_input_files({'name':'other.yz.json','mimeType':'application/json','buffer':json.dumps(other).encode()})
    page.locator('#restore').click()
    expect(page.locator('#frameLabel')).to_have_text('2 / 3')
    expect(page.locator('#fps')).to_have_value('14')
    page.locator('#undo').click()
    expect(page.locator('#fps')).to_have_value('6')
    expect(page.locator('#frameLabel')).to_have_text('1 / 8')
    assert page.evaluate('frames.map(f=>f.toDataURL())') == before
    page.locator('#redo').click()
    expect(page.locator('#frameLabel')).to_have_text('2 / 3')
    expect(page.locator('#fps')).to_have_value('14')
    assert page.evaluate('frames.map(f=>f.toDataURL())') == other['images']
    assert not errors, errors
    browser.close()
print('PASS: restore/undo/redo FPS and frame history')
