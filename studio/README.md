# Woonstudio

Open de webapp in een recente desktop- of mobiele browser. De 3D-weergave gebruikt Three.js met WebGL 2. Zonder grafische versnelling schakelt de app over op een eenvoudige CPU-renderer zonder texturen, transparantie, selectieranden of schaduwen. Die kan langzamer zijn en toont geüploade kunst niet op de wand.

## Starten en testen

Gebruik Node.js 22.12 of nieuwer, Python 3 en voor de tests Playwright met Chromium.

```sh
cd studio
npm ci
npm run dev
# Productiebestanden genereren
npm run build
# Browsercontroles
python -m pip install playwright
python -m playwright install chromium
npm test
```

De test kan ook een bestaande Chromium gebruiken via CHROME_BIN. De bestanden uit dist/ kunnen op een besloten statische webserver worden geplaatst. Serveer home.bin als ongewijzigd binair bestand zonder header Content-Encoding gzip. De app decomprimeert dit bestand zelf.

## Bediening

- Draai met de muis of je vinger op de achtergrond. Zoom met het wiel of + en −. Het venstericoon wisselt de hoogte van de muren.
- Sleep meubels in het 3D-model of bovenaanzicht. Kies onder Meubels een exemplaar of voeg een kopie toe met +. Posities en afmetingen zijn vrij aanpasbaar. De app controleert geen botsingen tussen meubels.
- Kies een kamer. Kijk rond door te slepen, loop met WASD, de pijltjes of de schermknoppen. Klik op de minikaart om te springen. Volgen toont een figuur en schakelt in krappe ruimtes terug naar ooghoogte. Gebruik de verdiepingskeuze voor de trap.
- Stijl past kleuren in de hele woning aan. Je eigen afbeelding hangt boven de tv. Wijzigingen en benoemde kopieën staan lokaal per browser. Exporteer een JSON-bestand via het menu naast Ontwerp bewaren om je ontwerp te delen of mee te nemen.
- Klik op het adres voor de galerij. Onder Dak en terras kun je de luchtfoto, lagen, onderliggende verdiepingen en het eerdere terrasidee tonen.

## Herkomst en interpretatie

- [Funda](https://www.funda.nl/detail/koop/rotterdam/appartement-statenweg-115-a/17234756/) geeft bij rechtstreeks downloaden een controlepagina. De oorspronkelijke Floorplanner-data in bron/funda/ en het Blender-script in de repo leveren de basis. De webweergave is een bewerkbaar ontwerp met bestaande modelkeuzes zoals de tv-wand en de werkkamer. De woonkamerhoogte verschilt per deel volgens de verkooptekening, terwijl het model per woonlaag een uniforme hoogte aanhoudt. Deurbladen zijn in de webversie weggelaten om door openingen te lopen.
- [Voorberg Makelaars](https://www.voorberg.nl/woningen/statenweg-115-a-rotterdam-1200874576c554fa74aa18146dc1dadc96fa5/) levert de verkoopserie. De 44 unieke bestanden zijn als WebP opgeslagen met behoud van de opgehaalde resolutie. In public/media/ staan 00–37 voor foto's, collages en impressies, 38–41 voor plattegronden en 42–43 voor 3D-tekeningen. source.json volgt dezelfde index. De foto’s bij de kamers zijn referenties. De oorspronkelijke 360°-tour en verkoopvideo zijn niet inbegrepen. Houd de beelden privé.
- [PDOK Luchtfoto RGB](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?service=WMS&request=GetCapabilities) 2025_orthoHR en de bestaande 3D BAG-gegevens van pand 0599100000755821 zijn vergeleken met dakfoto's 28–30 en plattegrond 39. De BAG-dakpunten liggen rond 16,16–16,25 m NAP. De luchtfoto is gedraaid met de gevelrichtingen. De dakrand in het beeld verschuift ten opzichte van de grondcontour. Voor de visuele vergelijking is de oorsprong verschoven naar pixel (30,675) bij circa 50 px/m. De schuine hoek ligt rechtsboven. De symbolen voor dakobjecten geven schattingen weer.
- Het model toont het hele panddak en afzonderlijk de kleinere vierde verdieping. De twee vaste trappen en glazen dakopbouwen uit het oorspronkelijke ontwerp zijn niet aangetoond en ontbreken in de webversie. Het oude rechthoekige terras van circa 9,41 bij 4,92 m staat standaard uit. Het overlapt enkele geschatte dakobjecten en reikt buiten de kamercontouren. Alleen een bijbehorende gemaatvoerde tekening kan de bedoelde terrasgrens en toegang bevestigen. Het schema is geen uitvoeringstekening.

## Model opnieuw opbouwen

Vanuit de hoofdmap met Blender 4.3 en Python met Pillow voor de luchtfoto. De webexport gebruikt de bestaande modelgenerator. De .blend en renders van de gebruiker blijven intact.

```sh
blender -b -P tools/blender_build.py -- bron/funda/statenweg-115a.fml /tmp/statenweg-web --no-render
blender -b /tmp/statenweg-web/statenweg-115a.blend -P tools/web_export.py
python tools/roof.py
```

## Plan en sfeerbeelden

Onder **Plan** zijn de glazen pui en keukendoorgang afzonderlijk te bedienen. De twee middelste delen schuiven achter de buitenste. De voorgestelde opening van 107 × 227 cm is een ruimtelijke studie. Draagconstructie en installaties zijn onbekend. Kies ook de tegelcombinatie en het tapijt. **Meubels** toont de hoogte van het complete geselecteerde object inclusief eventuele accessoires. Het aanpassen van de hoogte schaalt de hele groep verticaal.

**Sfeerbeelden** toont vaste opnames van de voorgestelde inrichting. De drie referenties komen van de bewoners. De webweergave gebruikt fotodelen uit verkoopbeelden 02, 17 en 21 als gevel en doorkijk. Die zijn indicatief en hebben geen volledige parallax. De airco's in woonkamer, slaapkamer en kantoor zijn op zicht geplaatst.

De negen vaste opnames zijn opnieuw te maken met onderstaande opdrachten na de modelexport. Voor nabewerking zijn oidn, numpy en Pillow nodig.

```sh
ROOM_SAMPLES=18 ROOM_WIDTH=1216 blender -b /tmp/statenweg-web/statenweg-115a.blend -P tools/room_views.py
python tools/room_finish.py
```
