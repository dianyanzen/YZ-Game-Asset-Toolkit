"""Offline browser UX regression, including real ZIP and recovery validation."""
import io, json, os, tempfile, zipfile
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[1]
html = (root / 'studio/index.html').read_text(encoding='utf-8')
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
    tmp = Path(tmp)
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'), args=['--no-sandbox'])
    ctx = browser.new_context(accept_downloads=True, viewport={'width': 390, 'height': 844})
    page = ctx.new_page()
    errors, remote = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: remote.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    # Navigation is blocked by container policy; use a simulated storage backend.
    ctx.set_offline(True)
    page.evaluate("""()=>{const data=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}})}""")
    page.set_content(html)
    page.locator('[data-workspace=all]').click()
    expect(page.locator('#bundle')).to_be_disabled()
    page.locator('#quickStart').click()
    expect(page.locator('#frameLabel')).to_have_text('1 / 8')
    page.locator('#quickPlay').click()
    page.locator('#pause').click()
    page.locator('#seek').fill('1')
    page.locator('#duplicate').click()
    expect(page.locator('#frameLabel')).to_have_text('2 / 9')
    page.locator('#undo').click()
    expect(page.locator('#frameLabel')).to_have_text('1 / 8')
    page.locator('#redo').click()
    expect(page.locator('#frameLabel')).to_have_text('2 / 9')
    page.locator('#autoBackup').check()
    expect(page.locator('#backupStatus')).to_contain_text('Local recovery copy saved')
    expect(page.locator('#recover')).to_be_enabled()
    with page.expect_download() as d:
        page.locator('#bundle').click()
    d.value.save_as(tmp / 'animation.zip')
    with zipfile.ZipFile(tmp / 'animation.zip') as z:
        assert z.testzip() is None
        assert set(z.namelist()) == {'atlas.png','metadata.json','animation.yz.json','START-HERE.txt'}
        meta = json.loads(z.read('metadata.json'))
        project = json.loads(z.read('animation.yz.json'))
        assert meta['frames'] == len(project['images']) == 9
        with Image.open(io.BytesIO(z.read('atlas.png'))) as im:
            assert im.size == (512,128)
    backup = page.evaluate("localStorage.getItem('yz-sprite-recovery-v1')")
    page.reload()
    page.evaluate("""raw=>{const data=new Map([['yz-sprite-recovery-v1',raw]]);Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}})}""", backup)
    page.set_content(html)
    page.locator('[data-workspace=all]').click()
    expect(page.locator('#recover')).to_be_enabled()
    page.locator('#recover').click()
    expect(page.locator('#status')).to_contain_text('Project reopened: 9')
    expect(page.locator('#frameLabel')).to_have_text('2 / 9')
    page.locator('#clearBackup').click()
    expect(page.locator('#recover')).to_be_disabled()
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    assert not errors, errors
    assert not remote, remote
    print('PASS: beginner flow, undo/redo, ZIP CRC and contents, recovery with simulated storage after reload, clear recovery, mobile width, no external requests or page errors')
    browser.close()
