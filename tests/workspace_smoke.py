"""Full current Studio UX smoke. Run with Playwright and Chromium installed."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    options = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
    browser = p.chromium.launch(**options)
    for width in (390, 1280):
        page = browser.new_page(offline=True, viewport={'width': width, 'height': 900})
        errors, network = [], []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: network.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
        page.set_content((root / 'studio/index.html').read_text(encoding='utf-8'))
        expect(page.locator('html')).to_have_attribute('lang', 'en')
        expect(page.locator('#welcome')).to_be_visible()
        expect(page.locator('#creator-project')).to_be_hidden()
        expect(page.locator('#pixel-studio')).to_be_hidden()
        page.locator('#quickStart').click()
        expect(page.locator('#frameLabel')).to_have_text('1 / 8')
        page.locator('#startGame').click()
        expect(page.locator('#creator-project')).to_be_visible()
        expect(page.locator('#world-workspace')).to_be_hidden()
        page.locator('#yzExample').click()
        page.locator('#nextWorld').click()
        expect(page.locator('#world-workspace')).to_be_visible()
        page.locator('#yzMapSample').click()
        expect(page.locator('#yzMapReport')).to_contain_text('All items can be reached')
        page.locator('#yzGamePlay').click()
        expect(page.locator('#yzGameCanvas')).to_be_visible()
        page.locator('[data-workspace=pixel]').click()
        expect(page.locator('#pxOpen')).to_be_visible()
        expect(page.locator('#undo')).to_be_visible()
        page.locator('[data-workspace=all]').click()
        expect(page.locator('#creator-project')).to_be_visible()
        expect(page.locator('#world-workspace')).to_be_visible()
        expect(page.locator('#provider-catalog')).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not errors, errors
        assert not network, network
        page.close()
    browser.close()
print('PASS: English workspace navigation and basic creator journey')
