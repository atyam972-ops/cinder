# Cinder — Limited streetwear drops from Toronto

A fast, dependency-free storefront for **Cinder**, a fictional Toronto streetwear label that releases short, numbered runs and never restocks. Drop 07 ("Ash") is live: twelve pieces, thirty to sixty of each, closing Sunday at 23:59.

**Designed & developed by Mahmoud Atya Kasem.**

> Demo storefront. Checkout and forms are front-end only: they show a confirmation message and store nothing on a server.

---

## Highlights

### Home
- **Interactive hanging rail** — all twelve pieces hang from a metal rail with a slow sway. On desktop the rail pans as you move the mouse and a "Pull" cursor follows you; on touch it becomes a swipe rail with per-piece labels. Hovering a piece dims the rest, swings it and shows its name and price.
- **Piece overlay** — click any piece on the rail to open a full-screen viewer: size picker, stock meter, *Add to bag*, *Save* and a link to the full product page. Arrow keys, swipe and Escape are supported.
- **Drop clock bar** — the hero footer is a live drop timer: split-flap style digits that flip every second, a rotating "C" seal, pulsing embers drifting up from the bottom edge and the drop rules on both sides. No scrolling marquee.
- This drop, The run, How it works (hanging step cards), live stock bars, Lookbook panel, Seen out (drag to scroll), Made by hand collage, Fit card, fabric quote, Archive timeline, Pop-ups, FAQ and the drop-list form.

### Shop
- All twelve pieces in a responsive grid with a **Quick add** button (`+ Bag · M`) on every card: adds the first available size straight to the bag, bumps the bag count and shows a toast.
- Hover states, stock line and low-stock cues shared across cards.

### Product page
- **Breadcrumbs**, numbered stamp on the visual, and specs: fabric, fit, care, edition and shipping.
- **Per-size stock** — under the size buttons: "4 left in size M", or "Only 3 left in L" in red when stock is low.
- **Save** (wishlist) button with a heart that fills, plus **Share** (copies the product link).
- **The details** — four product-specific bullet points per piece.
- **Size & fit** — a fit note for that garment type plus its flat measurement table (chest and length), with a link to the full size guide.
- **Accordions** — Shipping & returns, Edition & numbering, Care & repairs.
- **Hangs well with** — three styled pairings from the same drop.
- **Sticky add-to-bag bar** on small screens that slides in once the main button scrolls away, and remembers the selected size.

### Saved drawer (wishlist)
- Save any piece from its product page or from the piece overlay. The header shows `Saved (n)`.
- A slide-in drawer lists saved pieces with price, stock, *Add to bag* (first available size) and remove. Saved on this device (localStorage), so it survives a refresh. Escape or the dimmed backdrop closes it.

### Bag
- Bag button in the header with a count that bumps on every add.
- Bag page with quantity steppers, remove, subtotal and total. Stored in localStorage (`cinder_bag_v1`).

### More pages
- **Drops** archive: current drop feature plus six past drops, each with its own story page.
- **Lookbook**: eight night-time looks shot around Toronto.
- **About**: story, studio, three rules, pop-ups, contact CTA and design credit.
- **Contact**: form with inline success message and an eight-question FAQ accordion.
- **Size guide**: four measurement tables.
- **Legal**: terms, privacy and returns.
- **404** page for unknown routes.

### Site-wide
- Dark, high-contrast theme in Cinder's palette (ink `#0b0b0c`, cream `#ecebe6`, red `#c8231c`), with Inter Tight for UI, Instrument Serif italic for display lines and UnifrakturCook for the blackletter logo.
- Client-side router (History API) with per-route page titles; back/forward and deep links work.
- Responsive at desktop, tablet and mobile, a full-screen mobile menu, scroll-reveal animations, and a `prefers-reduced-motion` mode.
- Accessible basics: skip link, focus-visible outlines, ARIA states on size pickers, toggles, dialogs and live regions.
- No frameworks, no build step, no runtime dependencies.

---

## Run locally

Requires Node 18 or newer.

```bash
node server.mjs
```

Open <http://localhost:3000>. `server.mjs` is a tiny zero-dependency static server with a single-page fallback, so deep links like `/shop/gothic-tee` work. Change the port with `PORT=4000 node server.mjs`.

## Project structure

```
.
├── public/                 ← the whole site (this folder is deployed)
│   ├── index.html          Shell: header, mobile menu, footer, saved drawer, toast
│   ├── css/styles.css      All styles, sectioned and commented
│   ├── js/data.js          All content: products, drops, looks, FAQs, size charts
│   ├── js/app.js           Router, views, bag, saved list, clock, product logic
│   └── assets/
│       ├── fonts/          Inter Tight, Instrument Serif, UnifrakturCook (.woff2)
│       └── images/         Product, lookbook, studio and lifestyle images (.webp/.png)
├── server.mjs              Local static server with SPA fallback
├── build.mjs               Vercel build step: copies public/ to dist/
├── package.json            Scripts only: dev (node server.mjs) and build
├── worker.js               Cloudflare Worker (Freebuff Sites) that serves public/
├── sites.manifest.json     Freebuff Sites deploy manifest
├── vercel.json             Vercel config: build, clean URLs + SPA rewrites
└── README.md
```

## Editing content

Open `public/js/data.js`. Every page reads from it.

| What | Where |
| --- | --- |
| Products: name, colour, price, run, stock per size, details, pairings, copy | `products` |
| Past drops | `drops` |
| "Seen out" strip and Lookbook | `seenOut`, `looks` |
| Pop-ups, FAQs | `popups`, `faqs` |
| Size charts | `sizeCharts` (+ `fitNotes` per garment type) |
| Site name, email, currency, design credit | `site` |

Notes:
- `sizeStock` must add up to `left`, and every sold-out size must be `0`. (`soldOut` drives the disabled buttons.)
- Each product's `chart` must match a `key` in `sizeCharts` (`tees`, `hoodies`, `knits`, `jackets`).
- Each slug in `pairs` must be a product that exists.

The drop countdown targets the next Sunday at 23:59 (if that time has passed, it adds a week).

## Deploy

The site is fully static, so any static host works.

- **Vercel** — `vercel deploy --prod` from the repo root. `vercel.json` sets the build to `node build.mjs` (copies `public/` to `dist/`), serves `dist/`, and rewrites every route without a matching file to `index.html` (static files take precedence over rewrites).
- **Freebuff Sites (Cloudflare Workers)** — `worker.js` serves `public/` through `env.ASSETS` and falls back to `index.html` for client-side routes; `sites.manifest.json` wires it up.

## License

Demo project. Product imagery, fonts and copy belong to their original owners; Cinder is a fictional label used as a design reference.
