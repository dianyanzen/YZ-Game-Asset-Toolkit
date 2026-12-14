"""Pixel editor browser regression; point YZ_STUDIO_HTML at the desired revision."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright, expect

html=Path(os.environ.get('YZ_STUDIO_HTML',str(Path(__file__).resolve().parents[1]/'studio/index.html'))).read_text(encoding='utf-8')
with sync_playwright() as p:
    options={'executable_path':os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
    if os.environ.get('YZ_ISOLATED_DEV_NO_SANDBOX')=='1': options['args']=['--no-sandbox']
    browser=p.chromium.launch(**options)
    context=browser.new_context(offline=True,viewport={'width':390,'height':844})
    page=context.new_page(); errors=[]; requests=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:requests.append(r.url) if r.url.startswith(('http:','https:')) else None)
    page.set_content(html)
    page.locator('[data-workspace=all]').click()
    expect(page.locator('#pxOpen')).to_be_disabled()
    page.locator('#quickStart').click()
    expect(page.locator('#pxOpen')).to_be_enabled()
    page.locator('#next').click()
    original=page.evaluate('frames[1].toDataURL()')
    page.locator('#pxOpen').click();page.locator('#pxClear').click()
    page.locator('#pxOnion').check()
    page.locator('#pxApply').click()
    expect(page.locator('#pxMessage')).to_contain_text('Draw at least one visible pixel')
    assert page.evaluate('frames[1].toDataURL()')==original
    page.locator('#pxColor').fill('#ff0000')
    surface=page.locator('#pxCanvas');surface.focus();surface.press('Space')
    page.locator('#pxApply').click()
    expect(page.locator('#pxMessage')).to_contain_text('Changes applied')
    assert page.evaluate('Array.from(frames[1].getContext("2d").getImageData(0,0,1,1).data)')==[255,0,0,255]
    assert page.evaluate('Array.from(frames[1].getContext("2d").getImageData(0,0,64,64).data).filter((x,i)=>i%4===3&&x>0).length')==1
    edited=page.evaluate('frames[1].toDataURL()')
    page.locator('#undo').click();assert page.evaluate('frames[1].toDataURL()')==original
    page.locator('#redo').click();assert page.evaluate('frames[1].toDataURL()')==edited
    page.locator('#pxOpen').click();page.locator('#next').click()
    expect(page.locator('#pxApply')).to_be_disabled()
    page.locator('#pxDiscard').click();expect(page.locator('#pxTools')).to_be_hidden()
    page.locator('#pxOpen').click();page.locator('#pxClear').click()
    surface.scroll_into_view_if_needed();box=surface.bounding_box();assert box
    x=box['x']+box['width']*3.5/64;y=box['y']+box['height']*4.5/64
    page.mouse.move(x,y);page.mouse.down();page.mouse.move(x+box['width']*10/64,y,steps=3);page.mouse.up()
    page.locator('#pxApply').click()
    assert page.evaluate('Array.from(frames[2].getContext("2d").getImageData(3,4,11,1).data).filter((v,i)=>i%4===3&&v>0).length')==11
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    assert not errors, errors
    assert not requests, requests
    print('PASS: pixel edit, empty rejection, onion excluded, keyboard, undo/redo, stale draft guard, pointer stroke, mobile width, offline')
    browser.close()
