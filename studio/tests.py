"""E2E tests against the production files. Serve assets through Playwright routing."""
import gzip
import json
import os
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

root = Path(__file__).parent / 'dist'
data = json.loads(gzip.decompress((root / 'home.bin').read_bytes()))
assert len(data['plans']) == 2
assert not any(mesh[1].startswith(('trap berging','trap overloop','dakluik')) for mesh in data['meshes'])
assert len(list((root / 'media').glob('*.webp'))) == 44
assert (root / 'dak.jpg').stat().st_size > 10000

mattress=next(v for l,n,k,v,i in data['meshes'] if n=='logeerbed matras')
assert [max(mattress[j::3])-min(mattress[j::3]) for j in (0,2)]==[1400,2000]
assert sum(n.startswith('logeerbed kussen') for l,n,*_ in data['meshes'])==2
def meshes(prefix):
    return [v for l,n,k,v,i in data['meshes'] if n.startswith(prefix)]

jambs=sorted(meshes('plan penant'),key=lambda v:min(v[2::3]))
assert len(jambs)==2 and min(jambs[1][2::3])-max(jambs[0][2::3])==2400
assert min(meshes('plan bovenstrook')[0][1::3])==2300
assert max(max(v[::3]) for v in meshes('werkstoel'))<min(meshes('logeerbed ombouw')[0][::3])
assert len(meshes('plant overloop blad'))==13 and meshes('leesfauteuil poef')
assert len(meshes('lichtsnoer bol'))==16
assert len([n for _,n,*_ in data['meshes'] if n.startswith('domaso ') and 'zitting' in n])==8
assert max(meshes('eettafel golfblad')[0][1::3])==760
assert not any(l==0 and n.startswith('boekenkast') for l,n,*_ in data['meshes'])
chaise=next(v for l,n,k,v,i in data['meshes'] if n=='regalo onderbak chaise')
assert min(chaise[::3])>max(max(v[::3]) for l,n,k,v,i in data['meshes'] if n.startswith('salontafel'))
assert max(chaise[::3])==8880

def serve(route):
    path = urlparse(route.request.url).path.strip('/') or 'index.html'
    target = (root / path).resolve()
    assert root.resolve() in target.parents
    if target.exists():
        route.fulfill(path=target)
    else:
        route.fulfill(status=404)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROME_BIN'),args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':1360,'height':860})
    page.set_default_timeout(30000)
    errors = []
    page.on('pageerror',lambda error: errors.append(str(error)))
    page.route('https://studio.test/**',serve)
    page.goto('https://studio.test/')
    page.wait_for_selector('#modes button')
    def snap(name):
        if (folder := os.getenv('SNAPSHOTS')) and (not os.getenv('ONLY_SNAP') or name in os.environ['ONLY_SNAP'].split()):
            page.wait_for_timeout(600)
            page.screenshot(path=str(Path(folder)/(name+'.jpg')),quality=86)
    def click(text):
        page.get_by_role('button',name=text,exact=True).first.click()
    def state():
        return page.evaluate("JSON.parse(localStorage['sw115.draft'])")
    def compare(value):
        page.get_by_role('radio',name=value,exact=True).click()
    compare('Nu')
    snap('verkoop')
    compare('Plan')
    click('Plan')
    click('Bekijk boven')
    snap('badboven')
    compare('Nu')
    snap('oudeberging')
    assert state()['current']['bath']
    page.locator('article').get_by_role('button',name='Bekijk beneden').click()
    snap('badbeneden')
    compare('Plan')
    snap('toiletbeneden')
    assert 'Toilet beneden' in page.inner_text('#compare')
    assert not state()['current']['bath']
    page.locator('article').get_by_role('button',name='Bekijk boven').click()
    page.select_option('#level select',index=0)
    page.locator('article .item').first.click()
    compare('Nu')
    assert state()['current']['living'] and not state()['current']['bath']
    compare('Plan')
    click('3D-model')
    click('Gordijnen en rolluiken')
    page.get_by_label('Gordijnen dicht').fill('42')
    snap('half')
    page.get_by_role('button',name='Sluiten',exact=True).last.click()
    page.wait_for_function("JSON.parse(localStorage['sw115.draft']).shades.Woonkamer.blind===100")
    snap('dicht')
    for title in ['Eetkamer','Hobbykamer','Keuken','Kantoor','Slaapkamer']:
        page.locator('#windowRooms').get_by_text(title,exact=True).click()
        page.get_by_label('Rolluiken dicht').fill('51')
        if title!='Keuken':
            page.get_by_label('Gordijnen dicht').fill('28')
        snap('raam'+title)
    page.reload()
    page.wait_for_selector('#modes button')
    assert state()['shades']['Woonkamer']==dict(curtain=42,blind=100)
    assert state()['shades']['Kantoor']==dict(curtain=28,blind=51)
    page.evaluate("localStorage.removeItem('sw115.draft')")
    page.reload()
    page.wait_for_selector('#modes button')
    assert not state()['openKitchen']
    page.evaluate("localStorage['sw115.draft']=JSON.stringify({...JSON.parse(localStorage['sw115.draft']),layout:4,openKitchen:true,slide:71})")
    page.reload()
    page.wait_for_selector('#modes button')
    assert not state()['openKitchen'] and state()['slide']==71
    click('Plan')
    click('Kijk vanuit de eetkamer')
    snap('gesloten')
    click('Sfeerbeelden')
    assert page.locator('.large').get_attribute('src').endswith('keukenwand.webp')
    click('Open in 3D')
    assert not state()['openKitchen'] and state()['slide']==71
    assert page.get_by_label('Glazen schuifpui').is_checked()
    click('Kijk naar de schuifpui')
    snap('pui1')
    click('Pui sluiten')
    page.wait_for_function("JSON.parse(localStorage['sw115.draft']).slide===0")
    click('Pui openen')
    page.wait_for_function("JSON.parse(localStorage['sw115.draft']).slide===100")
    click('Pui sluiten')
    page.wait_for_function("JSON.parse(localStorage['sw115.draft']).slide===0")
    assert not state()['openKitchen']
    assert not page.get_by_label('Brede keukenopening').is_checked()
    click('Keuken openen')
    click('Kijk vanuit de eetkamer')
    snap('opendoor')
    click('Keuken sluiten')
    snap('dichtewand')
    click('Keuken openen')
    assert state()['openKitchen']
    click('Bovenaan')
    snap('openboven')
    click('Meubels')
    assert not page.locator('article .item').filter(has_text='Keukenkasten').count()
    click('Plan')
    click('Terrazzo · vierkant')
    snap('keukenB')
    assert state()['tile']=='spikkel'
    click('Dambord')
    snap('keukenA')
    click('Bekijk de bordeauxrode vakkenwand')
    snap('wand')
    click('Sfeerbeelden')
    click('Jouw voorbeeld')
    page.click('#exit')
    page.locator('#tray button').nth(4).click()
    snap('tafel')
    page.locator('#tray button').nth(5).click()
    snap('stoel')
    click('Bekijk de gevel')
    snap('gevel')
    page.select_option('#level select',index=1)
    page.locator('article .item').first.click()
    snap('office')
    page.locator('#tray button').nth(1).click()
    snap('tweepersoons')
    page.locator('#tray button').nth(2).click()
    snap('wasplek')
    click('Meubels')
    page.locator('article .item').filter(has_text='Wasmachine + droger').first.click()
    assert page.get_by_label('Hoogte in cm').input_value()=='174'
    click('Ruimtes')
    page.select_option('#level select',index=0)
    page.locator('#tray button').nth(3).click()
    snap('haken')
    click('Meubels')
    page.locator('article .item').filter(has_text='Garenkast').first.click()
    assert page.get_by_label('Hoogte in cm').input_value()=='189'
    page.get_by_label('Hoogte in cm').fill('193')
    page.get_by_label('Hoogte in cm').press('Enter')
    page.wait_for_function("JSON.parse(localStorage['sw115.draft']).objects['0-garenkast'].height===193")
    page.reload()
    page.wait_for_selector('#modes button')
    assert state()['objects']['0-garenkast']['height']==193 and state()['slide']==0
    page.click('#files')
    click('Begin opnieuw')
    snap('studio')
    click('Bovenaan')
    snap('plan')
    click('Stijl')
    click('Botanisch')
    assert state()['colors'][0]=='#547563'
    page.click('#undo')
    assert state()['colors'][0]=='#b4603d'
    page.click('#redo')
    page.set_input_files('#art',root/'media/35.webp')
    page.wait_for_selector('img[alt="Je kunstwerk"]')
    click('Meubels')
    before=len(state()['objects'])
    page.click('article .inline button')
    assert len(state()['objects'])==before+1
    page.locator('input[aria-label="Draai °"]').press('ArrowRight')
    assert list(state()['objects'].values())[0]['r']==5
    page.click('#save')
    page.fill('input[type=text]','Testontwerp')
    click('Bewaar kopie')
    with page.expect_download() as downloaded:
        click('Download JSON')
    click('Begin opnieuw')
    assert not state()['objects']
    page.click('#files')
    page.set_input_files('dialog input[type=file]',downloaded.value.path())
    page.wait_for_selector('dialog',state='hidden')
    assert state()['art'] and state()['objects']
    page.reload()
    page.wait_for_selector('#modes button')
    assert state()['objects']
    page.click('#address')
    page.keyboard.press('ArrowLeft')
    assert '44 / 44' in page.inner_text('h2')
    click('Plattegronden')
    assert '39 / 44' in page.inner_text('h2')
    click('Luchtfoto')
    page.locator('#layers input').last.check()
    snap('luchtfoto')
    click('Bekijk dak in 3D')
    click('Toon verdiepingen onder het dak')
    snap('stack')
    click('Alleen dak')
    click('Terrasidee verbergen')
    assert not state()['terrace']
    click('Toon terrasidee')
    assert state()['terrace']
    snap('terras')
    click('Bekijk de loungehoek')
    snap('lounge')
    page.select_option('#level select',index=1)
    click('Rondlopen')
    page.keyboard.down('w')
    page.wait_for_timeout(320)
    page.keyboard.up('w')
    assert page.is_visible('#map')
    click('Volgen')
    page.select_option('#level select',index=0)
    click('Volgen')
    snap('persoon')
    click('3D-model')
    page.set_viewport_size({'width':390,'height':844})
    page.reload()
    page.wait_for_selector('#modes button')
    snap('mobiel')
    page.click('#edit')
    page.click('article .item')
    assert page.is_visible('#pad')
    snap('mobielwalk')
    compare('Nu')
    assert state()['current']['living']
    compare('Plan')
    click('Ramen')
    page.get_by_label('Rolluiken dicht').fill('61')
    snap('mobielraam')
    assert state()['shades']['Woonkamer']['blind']==61
    assert not errors,errors
    browser.close()
    print('Desktop, mobile layout, gallery, design, storage and roof checks passed.')
