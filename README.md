# JSW Desserts — self-pickup website mockup v2.0

**Worth every bite.** A mobile-first interactive prototype for JSW Desserts / JSW Studio (@jswdesserts). Compact single-column ordering layout based on the user-provided Nona Pandan screenshot, with JSW colors, product content and branding. No hero, promotional sections or extra navigation. Desktop intentionally retains the narrow centered column.

> TEST MOCKUP ONLY. No database, inventory, payment gateway, authentication or live pickup availability. WhatsApp and Google Maps are real external links. No message is sent automatically.

## Run locally (Windows, macOS or Linux)

1. Install Node.js 20 or 22 LTS (Node.js 18+ is supported by the pinned Vite version): https://nodejs.org/.
2. Extract the ZIP. Open the `jsw-desserts` folder in VS Code or a terminal.
3. Run:

```sh
npm install
npm run dev
```

Open the URL printed in the terminal (normally `http://localhost:5173`). Open `/stamps` directly or use the Check Stamps banner link. Press Ctrl+C to stop the dev server. Internet access is required for the first npm install; images and fonts do not require any external service. The UI uses local system serif/sans fonts.

For a phone on the same Wi-Fi, run `npm run dev -- --host 0.0.0.0` and open the Network URL shown by Vite (allow the connection through the local firewall only on a trusted network).

```sh
npm test          # Node built-in unit tests; no installed packages required
npm run build     # create production static output in dist/
npm run preview   # locally preview the production build
```

When deploying the `dist/` folder, configure SPA fallback/rewrite to `index.html` for `/stamps` and any client-side routes. Deploy at the domain root. This is still a frontend prototype, not a production ordering system.

## Folder structure

```text
jsw-desserts/
├── data/
│   ├── products.js          # catalog, IDs, variants, prices, local images
│   ├── pickup.js            # rolling Jakarta dates, closed days, mock slots
│   ├── loyalty.js           # test stamp balances and eligible rewards
│   └── store.js             # address, contacts, announcement, FAQ, terms
├── public/images/           # original local SVG dessert illustrations + brand mark
├── src/
│   ├── components/
│   │   ├── Icon.jsx         # inline SVG icons
│   │   └── Modal.jsx        # accessible modal/drawer, escape and focus trap
│   ├── lib/order.js         # validation, phone normalization, totals, loyalty, persistence
│   ├── App.jsx              # home, /stamps, cart, checkout, order confirmation
│   ├── main.jsx             # React entry point
│   └── styles.css           # Tailwind directives + responsive brand styling
├── tests/order.test.js      # seven unit tests
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

Stack: React 18, Vite 6, Tailwind CSS 3, JavaScript, CSS, browser localStorage. Direct dependency versions are pinned in `package.json`. No `node_modules` or `dist` in the ZIP.

## Test the customer journey

- Open the home page and verify the announcement, store address and map link.
- Select one of eight rolling mock dates based on Asia/Jakarta. Two dates are closed and disabled; some evening slots are full and disabled. Limited slots may be selected. These are illustrative, not live capacity or cutoff times.
- After choosing an available date and time, open a dessert, select a variant and quantity, then Add to cart. Cart quantities can be changed or removed. Pickup can also be chosen inside the cart.
- Enter a test name and WhatsApp number. Checkout rejects missing/invalid details, dates, full slots and empty carts.
- Click **Order via WhatsApp (Mock)**. The order summary includes a sequential local ID, totals, pickup date/time, and updated mock stamp balance. The cart is cleared. An explicit second button opens a real WhatsApp chat with a pre-filled message labeled TEST MOCKUP; it does not send it. Do not send test orders to the outlet unless intended.
- Open **Check Stamps** and enter one of these numbers (or use the one-tap test buttons):

| Test WhatsApp | Initial balance | Expected outcome |
| --- | ---: | --- |
| 081284559993 | 7/10 | 3 more stamps needed |
| 081234567890 | 10/10 | Reward unlocked |
| 081299990000 | 0/10 | New mock customer |

Try a normal order of 2 cookie single units for the first number: Rp 90.000 and balance 9/10. Try a pudding with the second number and choose the reward at checkout: Rp 0, balance 0/10. A number may also be entered with +62 or 62. The initial mock balances change as orders are made.

## Loyalty assumptions for this mockup

- One paid **catalog unit** (one quantity, even for a box variant) earns one stamp. One box of 4 cookies counts as one unit, not four stamps.
- Ten existing stamps may redeem one eligible unit: cookie single, pudding 200ml or brownies personal slice. Put the desired item in the cart and select the reward after entering a qualifying phone number. The free unit earns no stamp. A maximum of one reward per mock order applies; remaining stamps carry forward.
- Stamp is awarded when the mock order is created, not after payment or a real WhatsApp confirmation. Opening the WhatsApp link again does not award extra stamps.
- The data model stores a simulated ledger, order history, schedule, cart and customer details under `jsw-desserts.mock.v1` in this browser. Data is not shared across devices and is not secure customer storage. Use fictional test customer information.
- To reset: open DevTools (F12) → Console and run `localStorage.removeItem('jsw-desserts.mock.v1'); location.reload();`. The seed balances and sequence start fresh.

## Customize and next steps

Replace SVG placeholders in `public/images/` with real product photos and update `data/products.js`. Edit `data/store.js` to update pickup details and public terms, `data/pickup.js` for date/slot rules, `data/loyalty.js` for loyalty policy, and `tailwind.config.js` / `src/styles.css` for palette and styling. To move beyond mockup, replace `src/lib/order.js` persistence with authenticated backend operations, server-side price and slot validation, inventory/capacity reservation, order ID generation and transactional loyalty updates. Do not rely on client-side data for production orders or stamp redemption.

## Verification notes — v2.0

- Seven Node unit tests passed; JSX transpilation passed.
- Desktop and mobile Chromium smoke checks passed for catalogue rendering, disabled dates, selecting a pickup slot, adding a cookie, mock checkout and the resulting 8-stamp balance. The browser check used an offline React 16 compatibility runtime, a fragment shim, and mocked localStorage/history; it does not establish a successful React 18/Vite/Tailwind build or real browser persistence.
- The npm registry was unavailable in the original environment, and local browser navigation was blocked in this revision. Run `npm install`, `npm run build` and `npm run dev` locally to verify the packaged toolchain.
- Product images are retained SVG illustrations, not actual JSW photos. The circular JSW text mark is a placeholder, not an official logo. The homepage shows the first variant price; the options dialog contains all original variants and prices.

## Version 3 update (from v2)

`/checkout` is now a dedicated mobile-width page (including on desktop), not a side drawer. The time buttons display only time; full slots remain disabled. The cart is a floating button with no surrounding fixed panel. Product, pickup, loyalty, order summary and checkout sections are separate components; page components live in `src/pages/`. Storage guidance is draft mock content in `data/storage.js` and must be confirmed before production. Checkout requires acknowledgement. No add-ons, vouchers, QR payment, or real payment are implemented. Existing prices, product images, pickup configuration, loyalty rule and localStorage key remain unchanged. Quantity cap: 99 per variant. Invalid stored cart data is normalized on load. This frontend does not execute SQL; before adding a real backend, enforce authorization, parameterized queries, server-side validation and transactional order/loyalty writes. Browser storage is not trusted production storage.

Run `npm test` (10 tests), then `npm run dev`. Existing v2 dependencies remain unchanged; if already installed, no reinstall is required. Configure SPA fallback to `index.html` for both `/checkout` and `/stamps` on static hosting. The package version is 3.0.0; an existing lockfile may retain the old root version until `npm install --package-lock-only` is run, without changing the pinned direct dependencies. Offline Chromium smoke testing used a compatibility runtime, not the installed React 18/Vite build. Actual npm build still needs verification locally.
