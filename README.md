# Statenweg 115A, Rotterdam

Het appartement (derde en vierde verdieping) als 3D-model, op basis van de maten van de Funda-plattegrond,
in de echte buurt en met onze eigen meubels.

**Zelf je huis in 3D maken?** [Kopieer de startprompt uit PROMPT.md](PROMPT.md). Begin met een Funda-link of plattegrond en voeg je eigen meubels toe met foto’s en maten.

## Interactieve woning

In [Woonstudio](https://woonstudio-blijdorp-84a7.ferronhooi.chatgpt.site) ([handleiding](studio/README.md)) kun je beide woonlagen in 3D verkennen, de woning inrichten, ontwerpen bewaren en de 44 verkoopbeelden bekijken. De dakweergave vergelijkt een PDOK-luchtfoto met de gebouwcontour en de vierde verdieping. Het dakterras en de daktrappen hieronder zijn ideeën uit het eerdere Blender-model. De ligging en toegang zijn niet bevestigd.

## Renders

`renders/` bevat fotorealistische beelden uit Blender (Cycles), per ruimte:

- Woonkamer: `woonkamer-tv.png`, `woonkamer-bank.png`, `woonkamer-ramen.png`, `eettafel.png`
- `keuken.png`, `slaapkamer.png`, `hal.png`, `overloop-derde.png`, `inloopkast.png`, `badkamer.png`
- Vierde verdieping: `kantoor.png`, `kantoor-tv.png`, `overloop-boven.png`, `wc-boven.png`, `berging-boven.png`
- Toekomstig dakterras: `dakterras.png`, `dakterras-lounge.png`, `dakterras-vogelvlucht.png`
- `overzicht-derde.png`, `overzicht-vierde.png`: van bovenaf, zonder plafond

`renders/statenweg-115a.blend` is het Blender-bestand zelf: openen, rondkijken, meubels verschuiven.

## Waar de data vandaan komt

- **Plattegrond**: `bron/funda/statenweg-115a.fml` is de originele Floorplanner-data achter de Funda-plattegrond
  (muren, deuren, ramen, keuken en sanitair, in cm).
- **Buurt**: `bron/3dbag/omgeving.json` komt uit de [3D BAG](https://3dbag.nl): alle gebouwen binnen 200 m, met
  echte vorm en hoogte. De plattegrond is in het pand gelegd via de afgeschuinde hoek (2,04 m) en de rechtergevel
  (9,85 m). Daaruit volgt dat de rechtergevel naar het zuidzuidoosten kijkt. De bomen zijn indicatief.
- **Meubels**: Hoekbank Regalo rechts roest en eetkamerstoel Domaso (Kwantum, op hun maten), en ons walnoten
  TV-meubel en onze salontafel (nagemaakt van foto's).

## Actuele webinrichting

In de webapp is de bordeauxrode vakkenwand met vier deuren behouden. In **Plan** vergelijk je twee tegelcombinaties, een glazen schuifpui en een optionele doorgang naar de keuken. De kleine kamer is een hobbykamer met haaktafel en garenkast. De hal heeft een schoenenbank. Boven staan twee werkplekken aan een gedeeld bureau en een logeerbed op tapijt. De actuele sfeerbeelden staan in `studio/public/ontwerp/`.

## Eerdere inrichting in de oorspronkelijke renders

**Derde verdieping**
- Woonkamer, achterste deel: de lage kast met vier deurtjes is weg en vervangen door een terracotta wand met het
  TV-meubel ervoor. De Regalo staat tegenover de TV met de chaise langs het grote raam; druppeltafel en geblokt kleed.
- Woonkamer, voorste deel: walnoten eettafel met zes Domaso-stoelen bij de hoekramen, hanglamp, houtkachel in de nis
  bij de keukenwand, boekenkast en een cognac leesfauteuil.
- Slaapkamer naast de woonkamer: bed tegen de zandkleurige achterwand, kledingkast, nachtlampjes.
- Kleine kamer: inloopkast met spiegel en poef.
- Hal: olijfgroene lambrisering, loper, spiegel, bankje met kapstok, prints en wandlampjes.
- Overloop: de trapopgang vanaf de straat komt hier uit, met leuning. Een steile vaste trap gaat erboven naar de
  vierde verdieping, met een trapgat en borstwering boven.
- Badkamer: wandtegels, ligbad met glazen douchewand en regendouche, spiegel en handdoeken.
- Keuken zoals hij is. Het blok in de halkast is de cv-ketel.

**Vierde verdieping**
- Kantoor, logeer- en gamekamer: bureau met twee schermen voor het raam, slaapbank, TV met spelcomputer tegen een
  donkergroene wand.
- Overloop: waskast en een leeshoek met boekenkast. WC met tegels tot 1,2 m en donkergroen erboven.
- Berging met stellingen en opbergdozen. In de berging en op de overloop staat een steile trap naar een dakluik.

**Dakterras (toekomst)**
- Op het hoofddak boven de vierde verdieping (ongeveer 9,4 x 4,9 m), bereikbaar via de twee steile trappen met
  glazen dakluiken. Vlonder, glazen balustrade, loungehoek aan de zonkant, eettafel met parasol, plantenbakken en
  een BBQ. Staat in de collectie `dakterras (toekomst)`, die je in Blender aan en uit zet. Volgens Funda heeft de
  VvE toestemming gegeven; een vergunning is nog nodig.
- Het dak ligt volgens de 3D BAG over het hele pand op 16,2 m NAP. De vierde verdieping boven de woonkamer hoort
  niet bij deze woning en staat in het model als dichte bouwmassa.

## Opnieuw genereren

```
python tools/fetch_3dbag.py 91091.65 438394.08 200 bron/3dbag/omgeving.json
blender --background --python tools/blender_build.py -- bron/funda/statenweg-115a.fml renders/ --samples 256
```

Met `--only woonkamer-tv keuken` render je alleen die beelden, en met `--samples 32` gaat het snel voor een test.
Camerastandpunten staan in `VIEWS`, de inrichting in `stage()` en weggehaalde muren in `SKIP_WALLS` in `tools/blender_build.py`.

## Andere bestanden

- `plattegronden/*.png`: controletekening per verdieping (`python tools/render.py ...`).
- `modellen/huidig.sh3d`: dezelfde plattegrond voor Sweet Home 3D (`python tools/fml_to_sh3d.py ...`),
  om snel zelf muren te schuiven.

De Funda-tekening is "ter indicatie" (Objecten & Co); de verdiepingen kunnen enkele centimeters afwijken.
