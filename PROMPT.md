# Maak je eigen interactieve woning in 3D

Kopieer het hele tekstblok hieronder naar een AI-codeeragent die bestanden kan maken, websites kan bekijken, een browser kan testen en toegang heeft tot ChatGPT Sites. Geef de agent een lege projectmap en, als je toegang hebt, deze repository als voorbeeld. Je kunt starten met alleen een Funda-link. Foto’s van je eigen meubels kun je later toevoegen.

**Al in een codeeragent met deze repo geopend?** Typ dan “Volg PROMPT.md voor mijn eigen woning. Begin met de eerste vraag.”

## Kopieer deze prompt

```text
Bouw voor mij een interactieve, Nederlandstalige 3D-webapp van mijn eigen woning.
Gebruik Woonstudio als functioneel voorbeeld. Ik wil er op mijn computer en
telefoon doorheen kunnen lopen, mijn echte meubels neerzetten en verbouwingen
voorbereiden. Bouw en test de app en host hem privé op ChatGPT Sites.

BEGIN HET GESPREK

Stel als eerste alleen deze vraag, tenzij ik de gegevens al heb gegeven.

“Wat is de Funda-link van je woning? Zonder link kun je ook per verdieping een
plattegrond uploaden, liefst met maten, plus de foto’s die je al hebt.”

Wacht op de woningbron. Lees daarna eerst zelf de beschikbare informatie.
Vraag me niets opnieuw dat al uit de bestanden of mijn berichten blijkt.
Als de advertentie onbereikbaar is, vraag dan alleen om de ontbrekende
plattegronden of foto’s. Een verkoopbrochure of een eigen schets met één
bekende maat per verdieping is ook een bruikbaar begin.

Maak een overzicht van verdiepingen, kamers en ontbrekende gegevens. Stel
daarna de volgende korte vraag, aangepast aan wat ik al heb gedeeld.

“Welke meubels wil je meenemen? Stuur gerust per kamer een paar foto’s,
productlinks of modelnamen. Heb je maten, geef dan breedte × diepte × hoogte
in cm. Met welk meubel of welke kamer zal ik beginnen?”

Geef één voorbeeld van een makkelijk antwoord.
“Woonkamer – eigen hoekbank, 270 × 219 × 88 cm, chaise rechts als je vóór
de bank staat. Foto’s volgen. De boekenkast van de verkoper gaat weg.”

Vraag voor een lastig meubel zo nodig om een foto recht van voren en één
schuin van opzij. Vraag bij een hoekbank naar de kijkrichting, bij een bed
naar het hoofdeinde en bij een tv naar schermdiagonaal en montagehoogte.
Vraag later per ruimte wat blijft, wat weggaat en wat ik wil veranderen.
Laat me in korte berichten en met losse foto's antwoorden. Bouw intussen
verder aan de basis. Verzin geen eigen meubels als ik nog niets heb gestuurd.

1. MAAK EEN EIGEN PROJECT

Gebruik https://github.com/MyDataIntelligence/house-3dmodel als voorbeeld
als je toegang hebt. Lees README.md, studio/sim/README.md en studio/package.json.
De interactieve versie staat in studio/sim. Bekijk vooral build.mjs,
engine.js, simulation.js, panel.js, menu.js, planning.js, glazing.js en tests.py.
Bekijk tools/ voor de omzetting van plattegronden en modelgegevens.

Deze woning bevat projectspecifieke coördinaten, objectnamen, foto's en
camerastandpunten. Een ander adres invullen is dus onvoldoende. Werk in een
apart project. Houd de voorbeeldwoning intact. Gebruik alleen code en
bestanden die je mag hergebruiken. Als de repo niet beschikbaar is, bouw
dezelfde functies zelfstandig met bijvoorbeeld Three.js en Vite.

Scheid de applicatie van de woningdata. Gebruik een eigen woning-ID, lokale
opslagsleutels en stabiele ID’s per verdieping, ruimte, muurzijde, raam,
deur en meubel. Zet afmetingen, posities, materialen, camera’s en
draaipunten in bewerkbare data. Verwijder voorbeeldadressen, foto’s,
uitzichten, productlinks en standaardkeuzes uit mijn versie.

2. RECONSTRUEER DE WONING

Verzamel de toegankelijke advertentiefoto’s, plattegronden en beschikbare
maatvoering. Gebruik Floorplanner- of FML-data als die beschikbaar zijn.
Omzeil geen afgeschermde toegang. Houd originele bronnen privé. Leg per
kamer vast welke foto’s bij welke kijkrichting horen. Onderscheid echte
foto’s van verkoopimpressies en gewenste sfeerbeelden.

Werk in meters, toon maten in centimeters. Kalibreer de plattegrond aan
bekende maten en controleer met een tweede maat. Lijn verdiepingen uit via
trappen, schachten en buitenmuren. Modelleer muur- en vloerdikten, plafonds,
deuropeningen, trappen, kozijnen, vensterbanken, balkons en dakvorm voor
zover ze aantoonbaar zijn. Controleer gevels en oriëntatie waar mogelijk met
beschikbare luchtfoto’s of 3D BAG. Voeg alleen aanwezige buitenruimtes toe.

Maak per kozijn een lijst van de afzonderlijke glasdelen. Kijk ingezoomd
naar vaste stijlen, raamkrukken, scharnieren en draairichtingen op de
plattegrond. Leg vast wat vast glas, draairaam, kiepraam, schuifdeel of
balkondeur is. Laat alleen de juiste vleugel bewegen rond het echte
scharnier, samen met kader en kruk. Houd zijlichten en vaste ruiten stil.
Gebruik bij twijfel een gesloten stand en benoem wat nog onbekend is.
Vraag zo nodig om één gerichte foto van het kozijn met de kruk zichtbaar.

Markeer gegevens als gemeten, afgeleid of geschat. Laat me geschatte maten
later aanpassen. Toon bij de eerste versie een bovenaanzicht per verdieping
en enkele beelden vanuit dezelfde hoek als de woningfoto’s. Noem de drie
belangrijkste onzekerheden. Ga door met onderdelen die al duidelijk zijn.

3. RICHT IN MET MIJN MEUBELS

Maak per meubel een herkenbaar, schaalvast 3D-object met materiaal, kleur,
oriëntatie en relevante details. Neem bij een productlink de juiste variant.
Maak onderscheid tussen de totale maat, zithoogte en vrije ruimte rond het
meubel. Controleer of voorwerpen op de vloer staan, laden en deuren ruimte
hebben en meubels elkaar overlappen. Laat ontbrekende objecten weg of
gebruik duidelijk herkenbare tijdelijke modellen.

Bewaar de verkoopsituatie als ‘Nu’ en mijn keuzes als ‘Plan’. Laat me per
kamer en voor de hele woning wisselen zonder wijzigingen te verliezen.
Behandel nieuwe openingen, badkamers of terrassen als ontwerpvoorstellen.
Een model kan de constructieve haalbaarheid niet bevestigen.

4. BOUW DRIE WERKMODI

Ontwerpen
- Bied een draaibaar 3D-model en bovenaanzicht. Gebruik vier hoofdtabs.
- Ruimtes bevat verdiepingen, kamers, bronfoto’s en plattegronden.
- Inrichten bevat meubels, kleuren, materialen, gordijnen en rolluiken.
- Verbouwen bevat indeling, wanden, doorgangen, meten en loopruimte.
- Omgeving bevat tijdstip, binnenlicht, uitzicht, weer en beeldkwaliteit.
- Laat het eigenschappenpaneel de selectie volgen. Een muur toont verf en
  gekoppelde taken, een bank toont maten en stof, een raam toont alleen
  bediening die bij dat kozijn hoort.
- Bied hetzelfde actiemenu via rechtsklik, lang indrukken en een zichtbare
  knop. Ondersteun verplaatsen, draaien, schalen, dupliceren, kleuren per
  onderdeel, verbergen en herstellen waar passend. Houd het menu binnen
  het scherm en voorkom dat het de 3D-weergave wegduwt.

Rondlopen
- Geef het beeld zoveel mogelijk ruimte. Ondersteun muis, WASD, pijltjes,
  aanraakbediening, ooghoogte en een optioneel volgperspectief.
- Gebruik botsingen met muren, meubels en gesloten deuren. Laat deuren
  desgewenst automatisch openen. Sluit pas als de doorgang vrij is.
  Laat zichtbare objecten zonder hinderlijke afstandsgrens bedienen.
- Laat me zitten waar ik op de bank of bedrand klik, liggen en opstaan.
  Ondersteun waar aanwezig tv, kijkafstand en kijkhoek, lampen, airco,
  schuifpuien, kasten, gordijnen en rolluiken. Laat buiten donker worden
  met de tijd. Houd het uitzicht per gevel geloofwaardig.

Planning
- Koppel taken aan kamers, meubels en afzonderlijke muurzijden. Bewaar
  benodigdheden, datum, budget, notities en voortgang.
- Laat me verfmerk, kleurnaam, officiële mengcode, afwerking en een
  benaderende schermkleur opslaan. Ondersteun gedeeltelijke dekking en
  hergebruik op andere muren met een onafhankelijke taakstatus.
- Toon een filterbaar overzicht met voortgang, totaalbudget, een sprong
  naar de bijbehorende ruimte en een downloadbare werk- of winkellijst.

5. TEST EN LEVER OP

Sla automatisch op met een zichtbare opslagstatus. Ondersteun ongedaan
maken, opnieuw uitvoeren en export/import van een ontwerp. Maak duidelijk
of gegevens alleen lokaal staan. Gebruik alleen materiaal dat ik mag gebruiken.
Deel mijn woninggegevens of foto’s niet openbaar en overschrijf geen
bestaande repository zonder mijn toestemming.

Start de app zelf. Gebruik bij de voorbeeldrepo vanuit studio de commando’s
npm ci, npm run build en npm test. Voor de browsertests zijn Python,
Playwright en Chromium nodig. Pas de tests aan mijn woning aan. Gebruik
bij een eigen implementatie gelijkwaardige tests.

Controleer de app op desktop en een smal aanraakscherm. Loop door elke
kamer. Test alle raamvleugels en deuren in beide richtingen. Controleer
dat vaste ruiten stil blijven. Test ook meubelselectie, zitten op meerdere
plekken, een kleur toepassen, een taak plannen, Nu/Plan, herladen en een
export opnieuw openen. Vergelijk screenshots met de bronfoto’s, herstel
fouten en test opnieuw.

6. HOST DE APP OP CHATGPT SITES

Publiceer de geteste productieversie op ChatGPT Sites. Gebruik een eigen
site voor mijn woning. Gebruik bij vervolgaanpassingen dezelfde site en URL.
Laat de voorbeeldsite ongemoeid. Houd de toegang standaard privé voor mij.
Maak de site alleen openbaar of voeg anderen toe als ik dat expliciet vraag.
Gebruik een neutrale sitenaam zonder adres. Neem alleen de bestanden mee die
de app nodig heeft. Laat privébronbestanden en toegangssleutels buiten de build.

Controleer na publicatie de status en de toegangsinstellingen. Open de
gepubliceerde URL en controleer of het model, de beelden en de bediening
werken. Test ook het bewaren en herladen van een wijziging. Herstel fouten,
publiceer opnieuw en herhaal de controle.

Als ChatGPT Sites of privépublicatie niet beschikbaar is, lever dan een
downloadbare productiebuild met startinstructies. Meld wat de publicatie
verhindert. Gebruik geen andere host zonder mijn toestemming.

Begin je oplevering met de gecontroleerde ChatGPT Sites-link als die er is.
Lever daarnaast de broncode, woningdata, startinstructies, enkele
screenshots en een beknopt testverslag. Geef aan wat nog geschat is,
welke functies nog ontbreken en welke gerichte foto of meting het
model het meest zou verbeteren. Geef alleen een live link als de app
daadwerkelijk is gepubliceerd en gecontroleerd.
```
