# Een video voorbereiden met Previs First

[Open de studio](https://joepbaks.github.io/previs-first/) · [Bekijk de gevechtsroute](https://joepbaks.github.io/previs-first/#crossing) · [Bekijk het voorbeeldboek](../examples/last-light.pdf)

Met een paar bewegende stippen kun je al zien of twee personages echt dichter bij elkaar komen. Hetzelfde geldt voor de camera. Als er een pilaar voor je acteur staat, kun je eerst de route aanpassen. Daar heb je nog geen videomodel voor nodig.

## Probeer het in twee minuten

1. Kies **60s fight** en klik op **19** in de tijdlijn. Druk op **Play**. Het getal boven de plattegrond gaat op 38, 39 en 40 seconden van 12 naar 8 naar 4 meter. De witte pijl is de camera. Het lichte vlak geeft de kijkhoek aan.
2. Kies **Last Light** en open beeld **04**. Vertraag naar **½×**. De paarse lichtcel verlaat de koerier en komt bij de drone. Je ziet de tekening naast de beweging.
3. Zet bij **Review note** wat je precies wilt veranderen. Met **Retake** markeer je het beeld voor herstel. **Print / PDF** maakt het boek met verhaal, omgeving, beelden en opmerkingen. Kies A4 liggend, met achtergronden en zonder kop- en voetteksten van de browser.
4. Bewaar je werk met **Save JSON**. Het bestand bevat ook je toegevoegde beelden. Je opent het later met **Open JSON**. De studio slaat niets automatisch op.

## Je eigen productie

**Begin met het conflict.** Klik op **New project**. Het voorbeeld met de trein is je startpunt. Vul bij **Story & cast** je eigen idee, script, sfeer, personages en geluid in. Stel de beeldverhouding en framerate in. Bepaal wie wat wil, waarom er nu iets moet gebeuren en wat het allerlaatste beeld is.

**Leg de wereld vast.** Voeg bij **+ Reference** je personages, belangrijke voorwerpen en een overzicht van de lege omgeving toe. Houd per camerahoek een schone achtergrond bij. Zet maten, pilaren en doorgangen vast in **Edit JSON**. Voor een groter project kun je de onderstaande opdracht en het [startbestand](../templates/starter.json) aan een AI-assistent geven.

> Volg AGENTS.md uit Previs First. Gebruik de opbouw van starter.json en docs/project-format.md. Werk mijn idee eerst uit in een script en een lijst van acties. Maak na mijn akkoord een overzicht van personages, rekwisieten en omgeving. Geef elk belangrijk object een vaste positie of eigenaar. Maak vervolgens één geldig JSON-bestand met alle routes en camera’s in meters. Laat me de beweging controleren vóór de scènebeelden. Vraag pas om een actuele prijs voor video als het storyboard klopt. Start geen betaalde opdracht zonder mijn akkoord.

**Speel de route af.** Pas een scène aan met **Edit shot** en voeg er een toe met **+ Shot**. Zet camera en onderwerp op een begin- en eindpositie. De studio koppelt aansluitende posities aan elkaar. Voeg voor complexe bewegingen tussenpunten toe in **Edit JSON**. Het ruwe camerabeeld gebruikt voor iedereen dezelfde stand-in van 1,70 m. Controleer hoogte, gezichten, sprongen en contact ook in de tekeningen.

**Maak de beelden.** Test eerst het lastigste contact en het ruimste overzicht. Een hand die al verkeerd in de tekening staat, blijft riskant in een video. Begin zo’n pose opnieuw vanuit de goedgekeurde karaktertekening en achtergrond. Voeg de gekozen versie toe met **+ Frame**. Bekijk de hele reeks in de PDF. Geef elk bruikbaar beeld de status **Approved**.

**Test pas dan de beweging.** Onder **Production checks** geef je per stap akkoord. **Export prompts** geeft je eerst het ontwerp, na de route ook de beeldprompts en na de beelden de proeven. Controleer de eerste proef op normale snelheid en vertraagd. Na goedkeuring van **Pilot** krijg je alle videoprompts. Neem de tekst en de juiste bestanden mee naar je eigen tool. De studio stuurt zelf niets naar Higgsfield, OpenRouter of een andere dienst.

**Houd de kosten bij.** Vervang de voorbeeldprijzen onder **Credit plan** door echte offertes. Schrijf de werkelijke kosten en reden van elke nieuwe poging in het [logboek](../templates/runs.csv). De voorbeeldfilm staat bewust vijf rekeneenheden boven het budget. Eén proef van drie seconden minder scheelt in dit rekenvoorbeeld zes eenheden. Bepaal eerst welk risico je dan ongetest laat.

**Werk het geluid apart af.** Leg de montage vast. Vergelijk de drop op twee momenten met hetzelfde beeld en dezelfde effecten. Let op de eerste mondbeweging, toonhoogte van het muziekstuk, dubbele klappen en de staart van de laatste slag. Bekijk de export op je telefoon en controleer of je het beeld en de muziek mag publiceren.

Meer details staan in de [productiehandleiding](field-guide.md), de [praktijkcase](case-study.md) en de [kopieerbare prompts](prompts.md).
