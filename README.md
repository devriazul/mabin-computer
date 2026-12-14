# mabin-computer

Concept online store for **Mabin Computer, Shariatpur Sadar**, set up to make it the first computer shop in Shariatpur that takes orders online. Includes the proposal deck.

Designed and developed by **[Devriazul](https://devriazul.pro.bd)** (Riazul Islam).

**Live demo:** https://devriazul.github.io/mabin-computer/

## What's here
- `index.html`, `styles.css`, `app.js`, `icons.js`: static demo store (no build step). Catalogue with search, categories and sort; cart with bKash / Nagad / card / COD and Shariatpur delivery zones; PC Builder with compatibility checks; service-ticket booking; English / Bangla toggle. Flat line icons (Lucide-style, ISC), scroll-reveal animations, sticky header, scroll progress bar, fly-to-cart animation and smooth anchor scrolling, all respecting reduced-motion settings. Products, prices and orders are sample data; nothing is charged.
- `assets/logo-*.svg`, `assets/logo-mark-512.png`, `favicon.svg`: Mabin Computer logo (concept).
- `assets/devriazul.svg`: developer badge.
- `assets/storefront.jpg`: photo of the real shop.
- `assets/products/`: official product photos from the manufacturers' websites (ASUS, TP-Link, Tenda, Epson, Canon, Logitech, Samsung, Transcend, SanDisk), used here only to show how the catalogue would look. Product names and images belong to their owners.
- `deck/Mabin-Computer-Digital-Store-Proposal.pptx` (and `.pdf`): 12-slide proposal deck. `deck/build_deck.js` generates it with pptxgenjs.

## Run locally
`npx live-server --port=5500` (auto-reload), or `python3 -m http.server`, then open http://localhost:5500.
