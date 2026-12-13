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
        if folder := os.getenv('SNAPSHOTS'):
            page.wait_for_timeout(600)
            page.screenshot(path=str(Path(folder)/(name+'.jpg')),quality=86)
    def click(text):
        page.get_by_role('button',name=text,exact=True).first.click()
    def state():
        return page.evaluate("JSON.parse(localStorage['sw115.draft'])")
    click('Plan')
    assert page.get_by_label('Glazen schuifpui').is_checked()
    click('Kijk naar de schuifpui')
    snap('pui1')
    click('Pui openen')
    page.wait_for_function("JSON.parse(localStorage['sw115.draft']).slide===100")
    click('Pui sluiten')
    page.wait_for_function("JSON.parse(localStorage['sw115.draft']).slide===0")
    click('Keuken sluiten')
    assert not state()['openKitchen']
    click('Keuken openen')
    click('Kijk vanuit de eetkamer')
    snap('opendoor')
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
    click('Bekijk de gevel')
    snap('gevel')
    page.select_option('#level select',index=1)
    page.locator('article .item').first.click()
    snap('office')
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
    click('Toon terrasidee')
    assert state()['terrace']
    snap('terras')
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
    assert not errors,errors
    browser.close()
    print('Desktop, mobile layout, gallery, design, storage and roof checks passed.')
