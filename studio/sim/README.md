# Woonstudio · simulator

De simulator gebruikt de daadwerkelijk gepubliceerde woning uit versie 39, inclusief de wandverf, productinformatie, afbeeldingen en keukenvariant. Die versie was uitgebreider dan de losse bronbestanden in studio. engine.js is de leesbaar opgemaakte distributie van die versie met integratiepunten voor de simulator en de aanpassingen in het paneel. Dit bestand bevat ook de gebundelde Three.js-code. Vervang het niet door een oudere build uit de hoofdmap.

## Starten vanuit studio

- npm ci
- npm run dev bouwt de simulator en serveert dist. Herstart na wijzigingen.
- npm run build maakt de productieversie. De bestandsnamen bevatten een hash.
- npm test bouwt en doorloopt de browsertests met Python Playwright en Chromium. Stel desgewenst CHROME_BIN en SNAPSHOTS in.
- npm run classic opent de eerdere GitHub-bronversie. Gebruik een apart browserprofiel voor die versie om opgeslagen ontwerpen gescheiden te houden.

## Onderdelen

- base bevat de statische bestanden en het woningmodel van versie 39. De 44 bestaande foto's komen uit ../public/media.
- space.js bepaalt grondvlakken en doorzoekbare ruimte. simulation.js bevat de koppeling met de scène, beweging, interacties, metingen, verlichting en de controle van routes. sim.css verzorgt het paneel op groot en klein scherm.
- build.mjs voegt de twee uitbreidingen vóór de bestaande runtime samen in één ES-module. Houd de lokale namen in de adapters gescheiden van die van de runtime.
- De bestaande ontwerpen blijven beschikbaar in dezelfde browser. Nieuwe wanden staan in structures in het ontwerp. Lengte, breedte, geluid en beeldkwaliteit staan apart in sw115.sim.
- Verbouwen geeft toegang tot het rapport per verdieping. Kies een regel om de route op de kaart af te spelen. Gebruik de schuif voor lichaamsbreedte om een bredere doorgang te testen. Het rapport toont de route in de actuele opstelling en vergelijkt die met 20 cm extra breedte.
- Tik bij Rondlopen op een zichtbaar meubel, raam of deur of gebruik E. Hiervoor geldt geen maximale afstand. Slapen verzet de gesimuleerde klok. Esc annuleert een meting of laat je opstaan.
- Kies Verbouwen → Wanden en klik op een recht wanddeel of maak een nieuwe scheidingswand. Buitenmuren en afzonderlijke afwerklagen zijn niet ontworpen om te verbouwen. De editor controleert de constructie niet.

## Grenzen van de simulatie

Deze simulatie gebruikt de modelmaten. Het raster heeft stappen van 5 cm in vier richtingen, met een startpunt per verdieping en het dichtstbijzijnde vrije punt bij elke bestemming. De test simuleert deuren die na doorgang weer dicht kunnen. De glazen pui behoudt de ingestelde stand. De draairuimtecheck bemonstert 16 standen tegenover meubels en nieuwe scheidingswanden. De virtuele persoon heeft een cirkelvormige voetafdruk. De rechthoekige grondvlakken omvatten soms accessoires of vrije ruimte onder een meubel. Bij een verandering van de plattegrond moeten routes opnieuw worden getest. Een route is geen garantie voor fysieke toegankelijkheid.

De klok stuurt sfeerlicht en simuleert geen zonbaan. Detail voegt materiaalreliëf, resolutie en lichtaccenten toe. De raamstanden zijn ontwerpvoorbeelden. Meubelinteracties gebruiken een camerastandpunt, zonder volledige lichaamsanimatie. De simulator werkt lokaal en bedient geen apparaten in de echte woning.

## Interactie en verlichting vanaf versie 41

- Inrichten koppelt selectie en navigatie aan elkaar. Ctrl+K of het vergrootglas zoekt door ruimtes, meubels en functies. Op een telefoon verschijnen de bewerkingsopties onder het model.
- F schakelt de dichtstbijzijnde deur. Bij automatisch openen wacht de deur tot de gebruiker de opening voorbij is. Handmatig sluiten op de drempel stelt het sluiten uit. Open houden annuleert dit. Voor het lopen gebruikt doors.js de drempel als blokkade tot het deurblad voldoende ver gedraaid is. Het open blad is daarna passeerbaar zodat het je niet kan insluiten. De simulatie van de draaicirkel voor obstakels in het ontwerp blijft actief.
- Details selecteert één geometrisch onderdeel, ook van een vaste inrichting. De kleurenkaart heeft directe voorvertoning en slaat wijzigingen in coatings of wallPaint op. Verf en taak biedt de bestaande deelvlakken en productcodes. Verzamelobjecten zonder eigen modelidentiteit delen soms een afwerking. Een functionele bediening zoals openen is alleen beschikbaar waar zo'n handeling gemodelleerd is.
- Studio gebruikt lokale lichtbronnen, contactschaduwen en materiaalreliëf. De tijd regelt de kleur van de omgeving en de gesimuleerde raamverlichting in de twee straatfoto's. Binnenlicht regelt de lokale lichtsterkte. Het zijn geen live beelden. In Licht staan extra puntlichten uit.
- In Volgen gebruikt body.js een geleed figuur met gestileerde loop-, trap-, reik- en rustbewegingen. Rondlopen toont een eerstepersoonsperspectief. Het model heeft geen gesimuleerde vingers of exacte handcontacten.

### Meubelmenu

Klik met rechts op een meubel in 3D of tijdens het rondlopen. Op een aanraakscherm houd je het meubel ongeveer een halve seconde vast. Bewegen annuleert het lang indrukken. Rechtsklikken werkt ook in de meubellijst. Sluit het menu met Escape of tik erbuiten.

In Plan kun je onder andere draaien, dupliceren, verbergen en de maten aanpassen. Controleer na het dupliceren de vrije ruimte. Kies bij een zitmeubel of bed een houding. Bij vaste onderdelen kun je de afwerking wijzigen. Voor een zelf geplaatste wand opent het menu de wandinstellingen.

### Planning en kijken

Via Planning kun je een taak aanmaken of een muur kiezen. Bewaar merk, kleurnaam, mengcode en afwerking bij de muurzijde. Een eerdere kleur kiezen kopieert de verfgegevens. De status, het budget en de datum blijven per muur onafhankelijk. De schermkleur is een benadering. Het ontwerp wordt lokaal opgeslagen, inclusief taken. Lijst opslaan downloadt de gefilterde planning als tekst.

Bij Zitten bepaalt de klikpositie je plek op de bank of de bedrand. Klik zittend opnieuw op hetzelfde meubel om te verschuiven. Vanuit de bank kun je de tv en soundbar schakelen. Kijk naar tv richt de camera op het midden van het scherm. De afstand loopt van oog tot schermcentrum. De hoek is gemeten ten opzichte van de loodlijn op het scherm. De televisie toont een gesimuleerd landschap.

### Navigatie vanaf versie 47

Ontwerpen opent het paneel met Ruimtes, Inrichten, Verbouwen en Omgeving. Inrichten bundelt meubels, kleuren en raambekleding. In Verbouwen staan de indeling, wanden, meetfunctie en routecontrole. Omgeving regelt daglicht, bewolking, uitzicht, kwaliteit en loopgedrag. De bewolking is een simulatie. Rondlopen klapt het paneel in. Via Meer kun je de camera op Volgen zetten. Planning opent de taken en de verflijst. Het vinkje onderaan geeft aan of het huidige ontwerp in deze browser is opgeslagen. Met Bestanden maak je een benoemde versie of exporteer je een kopie.

### Raamindeling

De webversie gebruikt glazing.js om afzonderlijke vleugels aan de modelopeningen te koppelen. Alleen de twee smalle ramen in de grote kamer (foto’s 00, 05 en 07) en het raam op de overloop (26) hebben een raamkruk en eigen draaipunt. De brede glasdelen en zijlichten blijven vast. Bij de hobbykamer is de werking niet zichtbaar en is openen uitgeschakeld. De drie balkondeuren volgen de draaibogen van plattegronden 38 en 39 en de beelden 03, 13 en 23. De tussenstijl van raam 23, profielmaten en maximale openingshoeken zijn geschat. Een eventuele kiepstand is niet af te leiden uit de foto’s.
