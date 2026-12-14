"""Production browser tests, with a read-only inspection hook added to the test response."""
import os
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1] / 'dist'
errors = []
def serve(route):
    file = root / (urlparse(route.request.url).path[1:] or 'index.html')
    if file.suffix == '.js':
        code = file.read_text().replace('return {panel,sync', 'window.inspectScene=()=>({world,ctx,eye,rest});return {panel,sync')
        route.fulfill(content_type='application/javascript',body=code)
    else:
        route.fulfill(path=file)

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv('CHROME_BIN'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page = browser.new_page(viewport={'width':1366,'height':865})
    page.set_default_timeout(12000)
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text[:250]) if m.type=='error' else None)
    page.route('https://studio.test/**',serve)
    page.goto('https://studio.test/')
    page.wait_for_selector('#modes button')
    def snap(name):
        if path:=os.getenv('SNAPSHOTS'):
            page.wait_for_timeout(450)
            page.screenshot(path=str(Path(path)/(name+'.jpg')))
    def click(text, scope='body'):
        page.locator(scope).get_by_role('button',name=text,exact=True).first.click()
    def tab(text):
        click(text,'#tabs')
    def check(code):
        return page.evaluate('()=>{const {world,ctx,eye,rest}=inspectScene();return '+code+'}')
    def state():
        return page.evaluate('JSON.parse(localStorage["sw115.draft"])')
    def slider(name,v):
        page.get_by_label(name,exact=True).evaluate('(el,v)=>{el.value=v;el.dispatchEvent(new Event("input"));el.dispatchEvent(new Event("change"))}',str(v))
    def report():
        tab('Beleven')
        click('Test mijn inrichting')
        page.wait_for_selector('.reportMap')
        text=page.locator('.results').inner_text()
        snap('routes')
        page.keyboard.press('Escape')
        return text
    assert check('ctx.gpu') or os.getenv('ALLOW_SOFTWARE')
    baseline=report()
    assert 'Woonkamer' in baseline and 'Bed links' in baseline and 'ruim' in baseline
    click('Detail')
    slider('Tijd',19)
    click('Licht')
    click('Klassiek')
    slider('Tijd',14)
    print('quality, time and routes',flush=True)
    tab('Bouwen')
    click('+ Scheidingswand')
    slider('Lengte',110)
    slider('X',263)
    slider('Y',-510)
    snap('wall')
    assert state()['structures'][0]['len']==110
    assert report()!=baseline
    tab('Bouwen')
    slider('Opening',90)
    assert state()['structures'][0]['gap']==90
    page.reload()
    tab('Bouwen')
    click('Wand verwijderen')
    assert not state()['structures']
    page.click('#undo')
    assert state()['structures']
    page.click('#redo')
    assert not state()['structures']
    print('wall and history',flush=True)
    click('Bovenaan')
    tab('Beleven')
    click('Afstand meten')
    cv=page.locator('#stage canvas')
    cv.click(position={'x':494,'y':370})
    cv.click(position={'x':536,'y':430})
    assert 'cm' in page.locator('.simHint').inner_text(),page.locator('.simHint').inner_text()
    click('Meting stoppen')
    tab('Meubels')
    page.get_by_placeholder('Zoek op deze verdieping').fill('hoekbank')
    page.locator('article .item:visible').first.click()
    assert 'cm' in page.locator('.objectCard').inner_text()
    snap('edit')
    tab('Ruimtes')
    page.locator('aside article .item').filter(has_text='Slaapkamer').first.click()
    snap('sleep')
    cv.click(position={'x':510,'y':566})
    snap('choices')
    click('Liggen')
    assert check('rest!==null && !!rest')
    click('Slapen tot 08.00')
    click('Opstaan')
    assert not check('!!rest')
    print('measure, select, sleep',flush=True)
    tab('Beleven')
    page.locator('article button.remote').filter(has_text='Raam').first.click()
    page.wait_for_timeout(1300)
    assert check('[...ctx.home.sceneControls].some(([k,r])=>k.startsWith("glass-")&&r.hinge.rotation.y!==0)')
    page.locator('#level select').select_option(index=1)
    tab('Plan')
    assert check('ctx.floor')==1
    assert 'Werkplek 1' in report()
    tab('Ramen')
    snap('curtains')
    tab('Ruimtes')
    page.locator('#level select').select_option(index=0)
    tab('Ruimtes')
    page.locator('aside article .item').filter(has_text='Hal').first.click()
    page.evaluate('()=>{const {ctx,eye}=inspectScene();eye.set(2.53,1.78,-2.62);ctx.turn(Math.PI,0);ctx.redraw()}')
    tab('Beleven')
    page.get_by_label('Deuren automatisch openen').uncheck()
    page.keyboard.down('w')
    page.wait_for_timeout(1800)
    page.keyboard.up('w')
    assert check('eye.z < -2.17 && eye.z > -2.60')
    page.get_by_label('Deuren automatisch openen').check()
    page.keyboard.down('w')
    page.wait_for_function('inspectScene().ctx.home.sceneControls.get("door-0-12").on')
    page.keyboard.up('w')
    print('door contact, windows, levels',flush=True)
    page.set_viewport_size({'width':390,'height':844})
    page.click('#close')
    snap('mobile')
    page.click('#edit')
    tab('Meubels')
    assert page.locator('aside').evaluate('el=>el.scrollWidth<=el.clientWidth')
    snap('mobilepanel')
    page.click('#close')
    page.locator('#level select').select_option(index=2)
    click('Beleven','#tools')
    assert 'terras' in report().lower() or check('ctx.floor')==2
    assert not errors,errors[:4]
    print('mobile and terrace passed')
    browser.close()
