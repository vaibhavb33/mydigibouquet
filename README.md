# Digital Bouquet

An SEO-first Next.js (App Router, TypeScript, Tailwind CSS) studio for creating and sharing personalized digital flower bouquets, handwritten stationery cards, photo memories, and interactive virtual birthday cakes.

## Key Features

- **5-Step Bouquet Studio (`/create/color/*` & `/create/gold/*`)**:
  - Pick 6 to 11 illustrated blooms across 12 flower varieties (`Orchid`, `Tulip`, `Dahlia`, `Anemone`, `Carnation`, `Zinnia`, `Ranunculus`, `Sunflower`, `Lily`, `Daisy`, `Peony`, `Rose`) in full Color or Gold Monochrome.
  - Pair with 4 greenery styles (`Sage`, `Olive`, `Eucalyptus`, `Baby's Breath`), shuffle stem arrangements, and choose from 5 paper wraps and 6 envelope designs.
  - Write handwritten cards, attach up to 5 photo memories, embed a YouTube clip, record a browser voice note, or play 6 Web Audio API instrumental tracks.
  - Export PNG keepsakes, optionally protect with a SHA-256 PIN, and generate shareable `/share/[slug]` links and downloadable QR codes.
- **Interactive Virtual Cake Studio (`/virtual-cake` & `/virtual-cake/create`)**: 5 cake flavors, 1–12 interactive blow-out candles, greeting cards, and link/QR sharing.
- **Curated Gallery & Floriography Guide (`/gallery`, `/gallery/[slug]`, `/flowers`, `/gift-ideas-online`)**: Occasion-based templates that load directly into the studio.
- **Technical & On-Page SEO**: Per-route metadata, canonical URLs, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, semantic breadcrumbs, and JSON-LD structured data (`Organization`, `WebSite`, `WebApplication`, `HowTo`, `Article`, `FAQPage`, `BreadcrumbList`). See [SEO-KEYWORD-RESEARCH.md](./SEO-KEYWORD-RESEARCH.md).

## Getting Started

```bash
npm install
npm run dev
```

For production:

```bash
npm run build
npm run start
```
