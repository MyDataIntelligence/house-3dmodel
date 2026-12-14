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
        code = file.read_text().replace('return {panel,sync', 'window.testPaint=showWallPaint;window.inspectScene=()=>({world,ctx,eye,rest});return {panel,sync')
        route.fulfill(content_type='application/javascript',body=code)
    else:
        route.fulfill(path=file)

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=os.getenv('CHROME_BIN'),args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page = browser.new_page(viewport={'width':1366,'height':865})
    page.set_default_timeout(60000)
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
        if text in ('Meubels','Raambekleding','Kleuren'):
            click('Inrichten','#tabs')
            if text!='Meubels':click(text,'.subNav')
        elif text=='Wanden':
            click('Verbouwen','#tabs')
            click(text,'.subNav')
        else:click(text,'#tabs')
    def check(code):
        return page.evaluate('()=>{const {world,ctx,eye,rest}=inspectScene();return '+code+'}')
    def state():
        return page.evaluate('JSON.parse(localStorage["sw115.draft"])')
    def slider(name,v):
        page.get_by_label(name,exact=True).evaluate('(el,v)=>{el.value=v;el.dispatchEvent(new Event("input"));el.dispatchEvent(new Event("change"))}',str(v))
    def report():
        tab('Verbouwen')
        click('Test mijn inrichting')
        page.wait_for_selector('.reportMap')
        text=page.locator('.results').inner_text()
        snap('routes')
        page.keyboard.press('Escape')
        return text
    assert check('ctx.gpu') or os.getenv('ALLOW_SOFTWARE')
    # Funda 00, 05, 07, 26 and the balcony arcs in 38/39. No general glass hinge.
    assert check("""(()=>{
      const keys=['glass-0-window-28-glas.001','glass-0-window-23-glas','upperwindow','door-0-37','door-0-20','door-1-4']
      const swings=Array.from(ctx.home.sceneControls).filter(([id,r])=>id.startsWith('glass-')||r.opening)
      if(swings.length!==keys.length||ctx.home.sceneControls.has('door-0-9'))return false
      return keys.every((id,i)=>{
        const r=ctx.home.sceneControls.get(id)
        if(!r?.hinge)return false
        r.meshes[0].geometry.computeBoundingBox();const bb=r.meshes[0].geometry.boundingBox
        const center=bb.getCenter(r.hinge.position.clone()).sub(r.hinge.position)
        const span=Math.max(bb.max.x-bb.min.x,bb.max.z-bb.min.z)
        const dx=(Math.cos(r.angle)-1)*center.x+Math.sin(r.angle)*center.z
        const dz=(Math.cos(r.angle)-1)*center.z-Math.sin(r.angle)*center.x
        return span<.85 && [-dx,dz,-dz,-dz,dx,dx][i]>.18
      })
    })()""")
    assert check('ctx.home.layers[0].children.some(m=>m.userData.fixedRoom===1&&m.userData.parts.some(p=>p.name==="window 23 glas vast"))')
    # The living room preset looks at the sofa from about 2.6 metres away.
    assert page.locator('#tabs button').all_inner_texts()==['Ruimtes','Inrichten','Verbouwen','Omgeving']
    click('Rondlopen','#modes')
    assert not page.locator('aside').is_visible()
    # Walking must not run click-only window handling (undefined hit).
    start = check('[eye.x, eye.y, eye.z]')
    for key in ('w','a','s','d'):
        page.keyboard.down(key)
        page.wait_for_timeout(250)
        page.keyboard.up(key)
        if check(f'Math.hypot(eye.x-({start[0]}),eye.z-({start[2]})) > .02'):
            break
    else:
        raise AssertionError('WASD did not move the visitor')
    assert not errors, errors
    page.evaluate('(p)=>{const {ctx,eye}=inspectScene();eye.set(...p);ctx.redraw()}',start)
    # A walk frame must not stop mouse-look or future input.
    yaw = check('ctx.yaw')
    canvas_bounds = page.locator('#stage canvas').bounding_box()
    cx = canvas_bounds['x'] + canvas_bounds['width'] * .5
    cy = canvas_bounds['y'] + canvas_bounds['height'] * .5
    page.mouse.move(cx, cy)
    page.mouse.down()
    page.mouse.move(cx + 80, cy, steps=8)
    page.mouse.up()
    page.wait_for_function(f' Math.abs(inspectScene().ctx.yaw-({yaw})) > .2')
    page.evaluate('(yaw)=>{const {ctx}=inspectScene();ctx.turn(yaw,-.15);ctx.redraw()}',yaw)
    assert not errors, errors
    page.click('#edit')
    page.wait_for_timeout(650)
    page.locator('#stage canvas').click(position={'x':386,'y':545})
    assert int(page.locator('.simHint').inner_text().split()[-2]) > 145
    canvas=page.locator('#stage canvas')
    pos={'x':386,'y':545}
    before=canvas.bounding_box()
    canvas.click(position=pos,button='right')
    assert canvas.bounding_box()==before
    menu=page.locator('#objectMenu')
    assert menu.get_attribute('aria-label')=='Hoekbank Regalo'
    menu.get_by_text('Dupliceren').click()
    assert any(k.startswith('extra-') for k in state()['objects'])
    page.click('#undo')
    assert not any(k.startswith('extra-') for k in state()['objects'])
    canvas.click(position=pos,button='right')
    menu.get_by_text('Zitten').click()
    assert check("rest.id==='0-regalo'")
    assert 'uit het midden' in page.locator('.simHint').inner_text()
    click('Tv aan','.simHud')
    click('Kijk naar tv','.simHud')
    assert check('ctx.home.sceneControls.get("living-tv").on')
    click('Tv uit','.simHud')
    click('Opstaan')
    click('Ontwerpen','#modes')
    baseline=report()
    assert 'Woonkamer' in baseline and 'Bed links' in baseline and 'ruim' in baseline
    tab('Omgeving')
    click('Bewolkt')
    assert check('ctx.views.children[0].material.color.r < .75')
    click('Helder')
    click('Studio')
    click('Nacht')
    assert check('ctx.views.children[0].material.color.r < .1')
    click('Dag')
    assert check('ctx.views.children[0].material.color.r > .95')
    page.keyboard.press('Control+k')
    page.get_by_placeholder('Zoek kamer, meubel of instelling…').fill('Verlichting')
    page.keyboard.press('Enter')
    click('Detail')
    slider('Tijd',19)
    click('Licht')
    click('Klassiek')
    slider('Tijd',14)
    print('quality, time and routes',flush=True)
    tab('Wanden')
    click('+ Scheidingswand')
    slider('Lengte',110)
    slider('X',263)
    slider('Y',-510)
    snap('wall')
    assert state()['structures'][0]['len']==110
    assert report()!=baseline
    tab('Wanden')
    slider('Opening',90)
    assert state()['structures'][0]['gap']==90
    page.reload()
    tab('Wanden')
    click('Wand verwijderen')
    assert not state()['structures']
    page.click('#undo')
    assert state()['structures']
    page.click('#redo')
    assert not state()['structures']
    print('wall and history',flush=True)
    click('Bovenaan')
    tab('Verbouwen')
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
    assert not page.locator('#tray').is_visible()
    page.locator('.itemActions').click()
    assert page.locator('#objectMenu').is_visible()
    page.keyboard.press('Escape')
    click('Meer','#tools')
    assert page.locator('#plus').is_visible()
    click('Minder','#tools')
    snap('edit')
    tab('Ruimtes')
    page.locator('aside article .item').filter(has_text='Slaapkamer').first.click()
    snap('sleep')
    cv.click(position={'x':692,'y':290})
    page.locator('#inspectPart .swatches button').nth(3).click()
    click('Toepassen','#inspectPart')
    assert any(p['hex']=='#994932' for p in state()['wallPaint'].values())
    page.click('#undo')
    tab('Ruimtes')
    cv.click(position={'x':510,'y':566})
    snap('choices')
    assert page.locator('#tabs .active').inner_text()=='Inrichten'
    click('Kleur','.simHud')
    page.locator('#inspectPart .swatches button').nth(6).click()
    click('Toepassen','#inspectPart')
    assert len(state()['coatings'])==1
    page.click('#undo')
    tab('Ruimtes')
    cv.click(position={'x':510,'y':566})
    click('Liggen')
    assert check('rest!==null && !!rest')
    click('Slapen tot 08.00')
    click('Opstaan')
    assert not check('!!rest')
    print('measure, select, sleep',flush=True)
    tab('Raambekleding')
    for room,expected in [('Slaapkamer','door-0-20'),('Keuken','door-0-37'),('Kantoor','door-1-4'),('Woonkamer','glass-0-window-28-glas.001'),('Eetkamer','glass-0-window-23-glas'),('Hobbykamer',None)]:
        page.get_by_label('Ruimte met ramen').select_option(label=room)
        controls=page.locator('article button.remote')
        if not expected:
            assert controls.count()==0
            continue
        assert controls.count()==1 and controls.get_attribute('data-remote')==expected
        for opened in [True,False]:
            controls.click()
            page.wait_for_function('([id,on])=>{const r=inspectScene().ctx.home.sceneControls.get(id);return r.goal==null&&r.hinge.rotation.y===(on?r.angle:0)}',arg=[expected,opened])
    print('window positions, fixed panes and balcony doors passed',flush=True)
    tab('Ruimtes')
    click('Boven','aside')
    tab('Verbouwen')
    assert check('ctx.floor')==1
    assert 'Werkplek 1' in report()
    tab('Raambekleding')
    assert page.get_by_label('Ruimte met ramen').input_value()=='5'
    page.get_by_label('Ruimte met ramen').select_option(label='Keuken')
    assert not page.get_by_label('Gordijnen dicht').count()
    page.get_by_label('Ruimte met ramen').select_option(label='Kantoor')
    snap('curtains')
    tab('Ruimtes')
    click('Woonlaag','aside')
    tab('Ruimtes')
    page.locator('aside article .item').filter(has_text='Hal').first.click()
    page.evaluate('()=>{const {ctx,eye}=inspectScene();eye.set(2.53,1.78,-2.62);ctx.turn(Math.PI,0);ctx.redraw()}')
    tab('Omgeving')
    page.get_by_label('Deuren automatisch openen').uncheck()
    page.keyboard.down('w')
    page.wait_for_timeout(1800)
    page.keyboard.up('w')
    assert check('eye.z < -2.17 && eye.z > -2.60')
    page.get_by_label('Deuren automatisch openen').check()
    page.keyboard.down('w')
    page.wait_for_function('inspectScene().ctx.home.sceneControls.get("door-0-12").on')
    page.keyboard.up('w')
    # Keep walking until the threshold is clear, then turn and come back.
    page.keyboard.down('w')
    page.wait_for_function('inspectScene().eye.z > -1.60',timeout=20000)
    page.keyboard.up('w')
    page.wait_for_function('!inspectScene().ctx.home.sceneControls.get("door-0-12").on')
    page.evaluate('()=>{const {ctx,eye}=inspectScene();eye.set(2.56,1.78,-1.41);ctx.turn(0,0);ctx.redraw()}')
    page.keyboard.down('w')
    page.wait_for_function('inspectScene().eye.z < -2.37',timeout=20000)
    page.keyboard.up('w')
    page.wait_for_function('!inspectScene().ctx.home.sceneControls.get("door-0-12").on')
    page.evaluate('()=>{const {ctx,eye}=inspectScene();eye.set(2.56,1.78,-2.36);ctx.redraw()}')
    page.keyboard.press('f')
    assert check('ctx.home.sceneControls.get("door-0-12").on')
    page.evaluate('()=>inspectScene().eye.z=-1.98')
    page.keyboard.press('f')
    assert check('ctx.home.sceneControls.get("door-0-12").wait')
    page.evaluate('()=>inspectScene().eye.z=-2.4')
    page.wait_for_function('!inspectScene().ctx.home.sceneControls.get("door-0-12").on')
    print('door contact in both directions, deferred closing, windows, levels',flush=True)
    page.set_viewport_size({'width':390,'height':844})
    page.click('#close')
    snap('mobile')
    click('Meer','#tools')
    click('Volgen','#cameraMode')
    assert page.locator('#cameraMode .active').inner_text()=='Volgen'
    click('Eigen ogen','#cameraMode')
    click('Minder','#tools')
    page.click('#edit')
    tab('Meubels')
    assert page.locator('aside').evaluate('el=>el.scrollWidth<=el.clientWidth')
    snap('mobilepanel')
    page.click('#close')
    page.click('#edit')
    tab('Ruimtes')
    click('Dakterras','aside')
    assert 'terras' in report().lower() or check('ctx.floor')==2
    page.set_viewport_size({'width':1366,'height':865})
    tab('Ruimtes')
    click('Woonlaag','aside')
    click('Ontwerpen','#modes')
    # Plan a wall, reuse the product, and update the status without changing its colour.
    def wall(key):
        page.evaluate('key=>{const h=inspectScene().ctx.home;window.testPaint(h.paintParts.find(m=>m.userData.paint===key))}',key)
    wall('0:headboard')
    page.fill('#wall-product','Linnen')
    page.fill('#wall-hex','#CBAD88')
    page.get_by_label('Mengcode',exact=True).fill('X-44')
    page.get_by_label('Merk',exact=True).fill('Test')
    page.get_by_label('Budget (€)',exact=True).fill('65')
    click('Bewaar kleur')
    assert state()['wallPaint']['0:headboard']['mix']=='X-44'
    wall('0:muur 0:right')
    page.get_by_label('Kleur uit dit huis').select_option(index=1)
    click('Bewaar kleur')
    assert state()['wallPaint']['0:muur 0:right']['mix']=='X-44'
    click('Planning','#modes')
    page.locator('#projectPlan .planCard select').first.select_option('Klaar')
    assert '1 van 2 klaar' in page.locator('.planSummary').inner_text()
    click('＋ Taak')
    page.locator('#projectPlan form input').first.fill('Rail ophangen')
    click('Bewaren','#projectPlan')
    assert len(state()['jobs'])==1
    page.set_viewport_size({'width':390,'height':844})
    assert page.locator('#projectPlan').evaluate('el=>el.scrollWidth<=el.clientWidth')
    snap('planning44')
    click('Sluiten','#projectPlan')
    print('planning passed',errors)
    assert not errors,errors[:4]
    print('mobile and terrace passed')
    browser.close()
