"""Offline smoke test for standalone example. Browser policy may block file://."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from collections import deque
import os

path = Path(os.environ.get('YZ_SAMPLE_HTML', str(Path(__file__).resolve().parents[1] / 'examples/collect-explore.html')))
with sync_playwright() as p:
    options = {'executable_path': os.environ['CHROMIUM_PATH']} if os.environ.get('CHROMIUM_PATH') else {}
    if os.environ.get('YZ_ISOLATED_DEV_NO_SANDBOX') == '1':
        options['args'] = ['--no-sandbox']
    browser = p.chromium.launch(**options)
    context = browser.new_context(offline=True, viewport={'width':390,'height':844})
    page = context.new_page()
    errors, network = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: network.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.set_content(path.read_text(encoding='utf-8'))
    expect(page.locator('#title')).to_have_text('My first farm')
    expect(page.locator('#message')).to_have_text('Collected 0 / 5')
    canvas = page.locator('#game')
    assert canvas.evaluate('(c)=>[c.width,c.height]') == [320,240]
    assert canvas.evaluate('(c)=>c.getContext("2d").getImageData(0,0,1,1).data[3]') == 255
    canvas.focus(); canvas.press('ArrowUp')
    assert page.evaluate('state.position') == 0
    page.locator('[data-move=right]').click(); page.locator('[data-move=right]').click()
    assert page.evaluate('state.position') == 2
    page.locator('[data-move=down]').click()
    assert page.evaluate('state.position') == 2
    world = page.evaluate('p.world')
    assets = {a['id']:a['recipe'] for a in page.evaluate('p.assets')}
    w,h = world['width'],world['height']
    walls = {i for i,id in enumerate(world['tiles']) if id and assets[id]=='tree'}
    targets = {i for i,id in enumerate(world['tiles']) if id and assets[id]!='tree'}
    pos = page.evaluate('state.position')
    moves = 0
    while targets:
        todo = deque([(pos,[])]); visited={pos}; path_steps=None
        while todo:
            cur,steps=todo.popleft()
            if cur in targets:
                path_steps=steps; end=cur; break
            x,y=cur%w,cur//w
            for direction,dx,dy in [('up',0,-1),('down',0,1),('left',-1,0),('right',1,0)]:
                nx,ny=x+dx,y+dy; nxt=ny*w+nx
                if 0<=nx<w and 0<=ny<h and nxt not in walls and nxt not in visited:
                    visited.add(nxt); todo.append((nxt,steps+[direction]))
        assert path_steps is not None
        for direction in path_steps:
            page.locator(f'[data-move={direction}]').click(); moves+=1
        pos=end; targets.remove(pos)
    expect(page.locator('#message')).to_have_text('All items collected!')
    assert page.evaluate('state.collected') == 5 and page.evaluate('state.won') is True
    page.locator('#restart').click()
    expect(page.locator('#message')).to_have_text('Collected 0 / 5')
    assert page.evaluate('state.position') == 0
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    assert not errors, errors
    assert not network, network
    print('PASS: offline set_content, canvas, keyboard, boundary, tree collision, all 5 collectibles, win, restart, 390px layout, 0 network requests, 0 page errors; route moves:', moves)
    browser.close()
