# Kit Completo | Assembly availability
A small React + TypeScript portfolio demo for Marcos Solutions. A dispatch clerk needs to know whether an order for inspection kits can be assembled. The shelf count includes material already committed to other orders. The application shows exactly which component is short and by how many units.

![Initial stock check for twelve kits](media/estoque.png)

[Watch the 16-second walkthrough](media/fluxo.mp4) · [Portuguese study guide](docs/ESTUDO.md)

## Try without installing anything
Extract the ZIP and open DEMO.html in a desktop browser. Start at 12 kits, enable “Mostrar somente itens em falta”, and look at the labels. Change the request to 9. Use “Simular reserva”, then check the remaining capacity. Use “Reiniciar exemplo” to repeat.

## Run and develop
Use Node 24 and npm in the directory containing package.json.
```sh
npm ci
npm run dev
```
Open the URL printed by Vite. To test and regenerate the offline file:
```sh
npm test
npm run build
node scripts/offline.mjs
```
Optional browser test (Python in a virtual environment):
```sh
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```
The scenario opens the compiled DEMO.html and writes the desktop and mobile screenshots. Set CHROMIUM_PATH when selecting an existing executable.

## Business rules
For each component, free stock equals on-hand minus reserved. Divide that balance by units per kit and round down. The smallest component capacity determines the number of complete kits. A request must be an integer from 1 to 999. A short order is blocked as a whole; there is no partial reservation.

For example, 29 labels minus 10 reserved leaves 19. Twelve kits need 24 labels, so the shortage is 5, not 3: missing components and missing complete kits are different measures. Nine kits use 18 labels. The last label cannot complete another kit.

## Implementation and trade-offs
- src/stock.ts owns fictional fixtures and pure planning/reservation functions. A reservation returns a new inventory snapshot; it does not remove on-hand stock or mutate the source.
- src/main.tsx stores inventory, quantity text, filter and announcement. The review is derived on each render. Filtering only affects displayed rows, never capacity or the decision to reserve.
- A native checkbox and form controls support keyboard operation. Text statuses complement color, and reset returns focus to the quantity field.
- tests/stock.test.mjs exercises rounding, reservations, invalid records and limits; tests/browser.py exercises a complete user journey. The portable HTML embeds the production JavaScript and CSS; no CDN or server is needed for the demo.

## Validation and scope
Executed on 14 December 2026: npm ci, TypeScript and Vite production build, six passing Node tests, and one passing Playwright scenario in Chromium 158. Raw results: docs/unit.txt, docs/build.txt, docs/browser.txt. The browser check covers filter behavior, keyboard reservation, recalculation, invalid input, reset focus and horizontal overflow at 390 px. The screenshots and silent video depict the running app.

One warehouse and one fixed recipe. No actual inventory is changed. Refresh discards simulated reservations. Production use would require server-side availability checks and atomic updates across all components to handle multiple orders at once. No multi-user behavior, screen-reader testing, WCAG certification, Safari or Firefox verification is claimed.
