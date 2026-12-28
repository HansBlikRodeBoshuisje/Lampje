# UAT-specificaties - Lampje 1.0

Specificatie (invoer van het ontwikkelproces): **Lampje kan aan en uit gezet worden.**

## Functionele eisen

- F1: Het lampje start in de status "uit".
- F2: Het lampje kan aan gezet worden; de lamp licht op en de status toont "Lampje is aan".
- F3: Het lampje kan uit gezet worden; de lamp is donker en de status toont "Lampje is uit".
- F4: Klikken op de lamp zelf wisselt de status (aan/uit).
- F5: De knoppen "Aan" en "Uit" zetten de status expliciet; de actieve knop is gedeactiveerd.

## Acceptatiecriteria (UAT)

| ID | Stap | Verwacht resultaat |
|----|------|--------------------|
| UAT-1 | Open index.html | Lamp is donker, status "Lampje is uit", knop "Uit" is gedeactiveerd |
| UAT-2 | Klik op "Aan" | Lamp licht op, status "Lampje is aan", knop "Aan" is gedeactiveerd |
| UAT-3 | Klik op "Uit" | Lamp is donker, status "Lampje is uit" |
| UAT-4 | Klik op de lamp zelf | Status wisselt van uit naar aan |
| UAT-5 | Klik nogmaals op de lamp | Status wisselt terug naar uit |
| UAT-6 | Klik op "Aan" terwijl het lampje al aan is | Lampje blijft aan (geen fout) |

## Uitvoering

- Unit tests: `node tests/lampje.test.js`
- UAT: open de pagina (lokaal of via GitHub Pages) en doorloop UAT-1 t/m UAT-6.
