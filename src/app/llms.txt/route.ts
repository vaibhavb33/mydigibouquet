import { SITE_URL } from "@/lib/seo";

export function GET() {
  const body = `# MyDigibouquet (${SITE_URL})

> MyDigibouquet is a free web studio for designing and sharing custom digital flower bouquets, handwritten digital letters, photo keepsakes, and interactive 3D virtual birthday cakes via instant share links and QR codes.

## Verified Platform Capabilities
- **Pricing & Access:** 100% free to create and share; no user account or app download required.
- **Digital Bouquet Studio (${SITE_URL}/create):**
  - **12 Illustrated Blooms** in both Full Color and Gold Monochrome editions: Rose, Peony, Tulip, Anemone, Carnation, Lily, Sunflower, Orchid, Dahlia, Ranunculus, Daisy, and Zinnia (pick 6 to 11 stems per bouquet).
  - **4 Greenery Foliages:** Sage, Olive, Eucalyptus, and Baby's Breath.
  - **Customization & Media:** 5 wrapping papers, 6 envelope styles, handwriting-styled lined stationery, 6 instrumental tracks, up to 5 photo attachments, browser-recorded voice note, optional YouTube video link, PNG export, QR code, and optional SHA-256 privacy PIN.
- **Interactive 3D Virtual Cake Studio (${SITE_URL}/virtual-cake/create/cake):**
  - **5 WebGL 3D Cake Flavors:** Strawberry Cream, Midnight Cocoa, Matcha, Honey Gold, and Romance Rose.
  - **Candles:** Classic Candles (Plain, Spiral, Polka Dot, Two-Tone; 8 colors; 1-12 candles) or Number Candles (0-99 two-digit keypad; 8 colors).
  - **Make a Wish Reveal:** Drag-to-rotate 3D preview and 5-second starry-sky countdown lighting 3D candle flames, paired with full card, photo, music, and voice sharing.
- **Privacy & Unlisted Links:** Recipient pages (/share/...) emit \`noindex, nofollow\` and are excluded from search indexing.

## Canonical Pages
- [Home & Studio Overview](${SITE_URL}/): Interactive preview, how-it-works guide, gallery showcase, and FAQs.
- [Bouquet Mode Selector](${SITE_URL}/create): Choose between Color Studio and Gold Monochrome Studio.
- [Color Bouquet Builder](${SITE_URL}/create/color/flowers): 5-step custom digital bouquet creator.
- [Gold Bouquet Builder](${SITE_URL}/create/gold/flowers): Monochrome gold botanical bouquet studio.
- [3D Virtual Birthday Cake](${SITE_URL}/virtual-cake): 3D interactive birthday cake showcase and FAQs.
- [Curated Gallery](${SITE_URL}/gallery): Seven mood and occasion templates (Soft Romance, Warm Gratitude, Quiet Apology, Bright Birthday, Gentle Miss You, Tender Encouragement, Photo Booth Love Story).
- [Flower Meanings & Floriography Guide](${SITE_URL}/flowers): Symbolism for all 12 blooms and 4 greenery foliages.
- [Thoughtful Digital Gift Guide](${SITE_URL}/gift-ideas-online): Long-distance, birthday, anniversary, and digital-vs-real flower gifting comparisons.
- [About MyDigibouquet](${SITE_URL}/about): Mission, sustainability focus, and studio principles.

## Contact
- Support & Inquiries: okayys07@gmail.com
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
