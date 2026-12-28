# Lampje

Een lampje dat aan en uit gezet kan worden. Ontwikkeld via het software ontwikkelproces: de specificatie is de invoer, de output is een drietal van software, reviewbevindingen en testbevindingen.

## Specificatie

Lampje kan aan en uit gezet worden.

## Software

Statische webapp:

- `index.html` - pagina met de lamp en de knoppen
- `lampje.js` - kernlogica: `Lampje` met `aan()`, `uit()`, `wissel()` en `isAan()`
- `app.js` - UI-koppeling (knoppen Aan/Uit, klik op de lamp wisselt de status)
- `style.css` - opmaak; de lamp gloeit als hij aan is

## Draaien

Open `index.html` in een browser (lokaal of via GitHub Pages).

## Testen

- Unit tests: `node tests/lampje.test.js`
- UAT-specificaties en acceptatiecriteria: `docs/UAT-specificaties.md`

## Kaders (gelden voor alle processtappen)

- GitHub-opslag: deze repository, branch `main`.
- Veiligheid: strikte CSP in `index.html`, geen secrets in de code, secret scanning op de bestanden.
