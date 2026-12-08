export type StudioMode = "color" | "gold";

export interface FlowerItem {
  id: string;
  name: string;
  colorImage: string;
  goldImage: string;
  meaning: string;
  pairingRole: string;
  occasions: string[];
  alt: string;
}

export interface GreeneryItem {
  id: string;
  name: string;
  colorImage: string;
  goldImage: string;
  description: string;
  alt: string;
}

export interface WrapItem {
  id: string;
  name: string;
  image: string;
  swatchHex: string;
  description: string;
}

export interface EnvelopeItem {
  id: string;
  name: string;
  closedSvg: string;
  openFrontSvg: string;
  openBackSvg: string;
  description: string;
}

export interface MusicTrackItem {
  id: string;
  name: string;
  iconSvg: string;
  description: string;
  notes: number[];
  tempoMs: number;
}

export type CandleType = "classic" | "number";
export type CandleStyle = "plain" | "spiral" | "polka" | "two-tone";

export interface CandleColorOption {
  id: string;
  name: string;
  hex: string;
  accentHex: string;
}

export const CANDLE_COLORS: CandleColorOption[] = [
  { id: "pink", name: "Pink", hex: "#f472b6", accentHex: "#fbcfe8" },
  { id: "sky-blue", name: "Sky Blue", hex: "#38bdf8", accentHex: "#bae6fd" },
  { id: "mint", name: "Mint", hex: "#34d399", accentHex: "#a7f3d0" },
  { id: "lemon", name: "Lemon", hex: "#facc15", accentHex: "#fef08a" },
  { id: "lavender", name: "Lavender", hex: "#a78bfa", accentHex: "#ddd6fe" },
  { id: "coral", name: "Coral", hex: "#fb7185", accentHex: "#fecdd3" },
  { id: "gold", name: "Gold", hex: "#d4a24c", accentHex: "#fde68a" },
  { id: "white", name: "White", hex: "#f8fafc", accentHex: "#cbd5e1" },
];

export const CANDLE_STYLES: { id: CandleStyle; name: string }[] = [
  { id: "plain", name: "Plain" },
  { id: "spiral", name: "Spiral" },
  { id: "polka", name: "Polka Dot" },
  { id: "two-tone", name: "Two-Tone" },
];

export interface CakeItem {
  id: string;
  name: string;
  image: string;
  flavor: string;
  description: string;
  accent: string;
  spongeHex: string;
  frostingHex: string;
  dripHex: string;
  garnishHex: string;
}

export interface FlowerSlot {
  x: number; // percentage offset from center (-45 to 45)
  y: number; // percentage offset from top (8 to 52)
  rotate: number; // degrees
  scale: number;
  zIndex: number;
}

export const FLOWERS: FlowerItem[] = [
  {
    id: "orchid",
    name: "Orchid",
    colorImage: "/flower/orchid.webp",
    goldImage: "/mono/flowers/orchid-gold.webp",
    meaning: "Refined beauty, devotion, and thoughtful admiration",
    pairingRole: "Adds sculptural elegance and elevated focal grace",
    occasions: ["Anniversary", "Soft Romance", "Milestone"],
    alt: "Illustrated purple orchid stem for digital flower bouquet",
  },
  {
    id: "tulip",
    name: "Tulip",
    colorImage: "/flower/tulip.webp",
    goldImage: "/mono/flowers/tulip-gold.webp",
    meaning: "Deep unconditional care, fresh starts, and gentle honesty",
    pairingRole: "Keeps the bouquet approachable, gentle, and human",
    occasions: ["Quiet Apology", "Gentle Miss You", "Spring"],
    alt: "Illustrated pink tulip bloom for virtual flower arrangement",
  },
  {
    id: "dahlia",
    name: "Dahlia",
    colorImage: "/flower/dahlia.webp",
    goldImage: "/mono/flowers/dahlia-gold.webp",
    meaning: "Inner strength, lasting commitment, and quiet dignity",
    pairingRole: "Brings rich geometric petal texture and depth",
    occasions: ["Encouragement", "Anniversary", "Warm Gratitude"],
    alt: "Illustrated dahlia flower bloom for custom online bouquet",
  },
  {
    id: "anemone",
    name: "Anemone",
    colorImage: "/flower/anemone.webp",
    goldImage: "/mono/flowers/anemone-gold.webp",
    meaning: "Sincerity, emotional clarity, and heartfelt anticipation",
    pairingRole: "Adds honesty, emotional clarity, and articulateness",
    occasions: ["Quiet Apology", "Warm Gratitude", "Gentle Miss You"],
    alt: "Illustrated anemone flower with dark center for digital bouquet",
  },
  {
    id: "carnation",
    name: "Carnation",
    colorImage: "/flower/carnation.webp",
    goldImage: "/mono/flowers/carnation-gold.webp",
    meaning: "Loyalty, enduring affection, and steady gratitude",
    pairingRole: "Provides loyalty, emotional steadiness, and lasting care",
    occasions: ["Warm Gratitude", "Tender Encouragement", "Mother's Day"],
    alt: "Illustrated ruffled carnation flower for online bouquet",
  },
  {
    id: "zinnia",
    name: "/flower/zinnia.webp".includes("zinnia") ? "Zinnia" : "Zinnia",
    colorImage: "/flower/zinnia.webp",
    goldImage: "/mono/flowers/zinnia-gold.webp",
    meaning: "Daily remembrance, playfulness, and joyful resilience",
    pairingRole: "Adds playfulness, youthfulness, and bright durability",
    occasions: ["Bright Birthday", "Friendship", "Thinking of You"],
    alt: "Illustrated vibrant zinnia bloom for birthday digital bouquet",
  },
  {
    id: "ranunculus",
    name: "Ranunculus",
    colorImage: "/flower/ranunculus.webp",
    goldImage: "/mono/flowers/ranunculus-gold.webp",
    meaning: "Radiant charm and quiet romantic fascination",
    pairingRole: "Adds softness and layered emotional depth without heaviness",
    occasions: ["Soft Romance", "Gentle Miss You", "Love Letter"],
    alt: "Illustrated layered ranunculus bloom for romantic bouquet",
  },
  {
    id: "sunflower",
    name: "Sunflower",
    colorImage: "/flower/sunflower.webp",
    goldImage: "/mono/flowers/sunflower-gold.webp",
    meaning: "Pure joy, warmth, loyalty, and celebratory light",
    pairingRole: "Creates instant brightness and outward celebratory energy",
    occasions: ["Bright Birthday", "Congratulations", "Encouragement"],
    alt: "Illustrated golden sunflower for cheerful virtual bouquet",
  },
  {
    id: "lily",
    name: "Lily",
    colorImage: "/flower/lily.webp",
    goldImage: "/mono/flowers/lily-gold.webp",
    meaning: "Serenity, devotion, renewal, and calm breathing room",
    pairingRole: "Introduces calm, refined breathing room and quiet structure",
    occasions: ["Soft Romance", "Warm Gratitude", "Quiet Apology"],
    alt: "Illustrated white lily flower for serene digital bouquet",
  },
  {
    id: "daisy",
    name: "Daisy",
    colorImage: "/flower/daisy.webp",
    goldImage: "/mono/flowers/daisy-gold.webp",
    meaning: "Simple joy, optimism, loyal friendship, and gentle hope",
    pairingRole: "Adds lightness, optimism, and gentle hope",
    occasions: ["Tender Encouragement", "Friendship", "Get Well Soon"],
    alt: "Illustrated daisy bloom for uplifting virtual bouquet",
  },
  {
    id: "peony",
    name: "Peony",
    colorImage: "/flower/peony.webp",
    goldImage: "/mono/flowers/peony-gold.webp",
    meaning: "Generosity, romance, good fortune, and celebration",
    pairingRole: "Rounds out the bouquet with generosity and lush fullness",
    occasions: ["Bright Birthday", "Soft Romance", "Wedding"],
    alt: "Illustrated lush peony flower for luxury digital bouquet",
  },
  {
    id: "rose",
    name: "Rose",
    colorImage: "/flower/rose.webp",
    goldImage: "/mono/flowers/rose-gold.webp",
    meaning: "Timeless love, warmth, devotion, and romantic focus",
    pairingRole: "Brings warmth and unmistakable romantic focus",
    occasions: ["Soft Romance", "Valentine's Day", "Anniversary"],
    alt: "Illustrated classic rose stem for romantic digital bouquet",
  },
];

export const GREENERY_OPTIONS: GreeneryItem[] = [
  {
    id: "sage",
    name: "Sage",
    colorImage: "/bush/bush-06.webp",
    goldImage: "/mono/bush/bush-06.webp",
    description: "Soft dusty green foliage with a balanced meadow silhouette and hand-tied bow.",
    alt: "Sage greenery foliage base with ribbon bow",
  },
  {
    id: "olive",
    name: "Olive",
    colorImage: "/bush/bush-07.webp",
    goldImage: "/mono/bush/bush-07.webp",
    description: "Slender Mediterranean olive branches that frame blooms with calm movement.",
    alt: "Olive branch greenery base with ribbon bow",
  },
  {
    id: "eucalyptus",
    name: "Eucalyptus",
    colorImage: "/bush/bush-08.webp",
    goldImage: "/mono/bush/bush-08.webp",
    description: "Rounded silver-dollar eucalyptus leaves for a modern botanical profile.",
    alt: "Eucalyptus greenery foliage base with ribbon bow",
  },
  {
    id: "babys-breath",
    name: "Baby's Breath",
    colorImage: "/bush/bush-09.webp",
    goldImage: "/mono/bush/bush-09.webp",
    description: "Airy cloud-like clusters of delicate white blossoms around the stems.",
    alt: "Baby's breath airy floral foliage base with ribbon bow",
  },
];

export const WRAP_OPTIONS: WrapItem[] = [
  {
    id: "blush",
    name: "Blush",
    image: "/wraps/warp-blush-01-2.webp",
    swatchHex: "#f1d7d2",
    description: "Soft warm rose paper wrap for romantic and gentle letters.",
  },
  {
    id: "kraft",
    name: "Kraft",
    image: "/wraps/kraft.webp",
    swatchHex: "#cfb494",
    description: "Artisanal brown kraft paper for earthy, everyday sincerity.",
  },
  {
    id: "lilac",
    name: "Lilac",
    image: "/wraps/lilac.webp",
    swatchHex: "#ddd0e6",
    description: "Muted lavender-lilac wrap with a dreamy pastel tone.",
  },
  {
    id: "mist",
    name: "Mist",
    image: "/wraps/mist.webp",
    swatchHex: "#d6e2e8",
    description: "Cool morning blue-grey wrap for calm apologies and miss-you notes.",
  },
  {
    id: "sage",
    name: "Sage",
    image: "/wraps/sage.webp",
    swatchHex: "#cad8c5",
    description: "Botanical sage green wrap echoing classic garden floristry.",
  },
];

export const ENVELOPE_OPTIONS: EnvelopeItem[] = [
  {
    id: "signature-note",
    name: "Signature Note",
    closedSvg: "/envelope-style/figma-envelope-closed.svg",
    openFrontSvg: "/envelope-style/figma-envelope-open-front.svg",
    openBackSvg: "/envelope-style/figma-envelope-open-back.svg",
    description: "Crimson-lined airmail stationery sealed with botanical warmth.",
  },
  {
    id: "envelope",
    name: "Envelope",
    closedSvg: "/envelope-style/envelope-closed.svg",
    openFrontSvg: "/envelope-style/envelope-open-front.svg",
    openBackSvg: "/envelope-style/envelope-open-back.svg",
    description: "Classic crisp white folded stationery envelope.",
  },
  {
    id: "gift",
    name: "Gift",
    closedSvg: "/envelope-style/gift-closed.svg",
    openFrontSvg: "/envelope-style/gift-open-front.svg",
    openBackSvg: "/envelope-style/gift-open-back.svg",
    description: "Teal ribbon-wrapped keepsake envelope for celebrations.",
  },
  {
    id: "cute-love",
    name: "Cute Love",
    closedSvg: "/envelope-style/cute-love-closed.svg",
    openFrontSvg: "/envelope-style/cute-love-open-front.svg",
    openBackSvg: "/envelope-style/cute-love-open-back.svg",
    description: "Warm kraft-brown love envelope made for heartfelt letters.",
  },
  {
    id: "violet",
    name: "Violet",
    closedSvg: "/envelope-style/violet-closed.svg",
    openFrontSvg: "/envelope-style/violet-open-front.svg",
    openBackSvg: "/envelope-style/violet-open-back.svg",
    description: "Deep plum-violet stationery for poetic and evening messages.",
  },
  {
    id: "birthday",
    name: "Birthday",
    closedSvg: "/envelope-style/birthday-closed.svg",
    openFrontSvg: "/envelope-style/birthday-open-front.svg",
    openBackSvg: "/envelope-style/birthday-open-back.svg",
    description: "Blush-rose celebratory envelope designed for birthday wishes.",
  },
];

export const MUSIC_TRACKS: MusicTrackItem[] = [
  {
    id: "melancholy",
    name: "Melancholy",
    iconSvg: "/button/piano.svg",
    description: "Gentle solo felt-piano chords in A minor",
    notes: [220, 261.63, 329.63, 392, 329.63, 293.66, 261.63, 246.94],
    tempoMs: 650,
  },
  {
    id: "digital",
    name: "Digital",
    iconSvg: "/button/box.svg",
    description: "Warm music-box chimes with crystalline shimmer",
    notes: [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 392],
    tempoMs: 480,
  },
  {
    id: "violin",
    name: "Violin",
    iconSvg: "/button/acoustic.svg",
    description: "Expressive chamber strings with soft legato swell",
    notes: [293.66, 349.23, 440, 523.25, 440, 392, 349.23, 329.63],
    tempoMs: 720,
  },
  {
    id: "glow",
    name: "Glow",
    iconSvg: "/button/harp.svg",
    description: "Airy botanical harp arpeggios in F major",
    notes: [349.23, 440, 523.25, 698.46, 659.25, 523.25, 440, 392],
    tempoMs: 520,
  },
  {
    id: "guitar",
    name: "Guitar",
    iconSvg: "/button/play.svg",
    description: "Warm fingerpicked acoustic cadence in G major",
    notes: [196, 246.94, 293.66, 392, 329.63, 293.66, 246.94, 220],
    tempoMs: 560,
  },
  {
    id: "saxophone",
    name: "Saxophone",
    iconSvg: "/button/mute.svg",
    description: "Soft evening jazz ballad warmth",
    notes: [261.63, 311.13, 392, 466.16, 440, 392, 349.23, 293.66],
    tempoMs: 680,
  },
];

export const VIRTUAL_CAKES: CakeItem[] = [
  {
    id: "strawberry-cream",
    name: "Strawberry Cream",
    image: "/cakes/strawberry-cream.png",
    flavor: "Vanilla sponge layered with whipped cream & fresh strawberries",
    description: "Light, bright, and classic for joyful birthday celebrations.",
    accent: "#d8674d",
    spongeHex: "#f7dfb9",
    frostingHex: "#fff7f2",
    dripHex: "#f48fa1",
    garnishHex: "#d93b54",
  },
  {
    id: "midnight-cocoa",
    name: "Midnight Cocoa",
    image: "/cakes/midnight-cocoa.png",
    flavor: "Rich dark chocolate ganache with velvet cocoa crumb",
    description: "Deep, celebratory indulgence for late-night birthday wishes.",
    accent: "#5a3d31",
    spongeHex: "#3b231b",
    frostingHex: "#4d2f24",
    dripHex: "#26150f",
    garnishHex: "#8c5b43",
  },
  {
    id: "matcha",
    name: "Matcha",
    image: "/cakes/matcha.png",
    flavor: "Ceremonial Uji matcha cream with delicate sponge",
    description: "Calm botanical sweetness with modern patisserie elegance.",
    accent: "#467444",
    spongeHex: "#88ab6e",
    frostingHex: "#d6e8c8",
    dripHex: "#628b4d",
    garnishHex: "#3e6935",
  },
  {
    id: "honey-gold",
    name: "Honey Gold",
    image: "/cakes/honey-gold.png",
    flavor: "Wildflower honey sponge with toasted caramel glaze",
    description: "Warm golden tones crafted for milestone toasts and anniversaries.",
    accent: "#c8a96e",
    spongeHex: "#e9be72",
    frostingHex: "#fff5dc",
    dripHex: "#d99d3b",
    garnishHex: "#e2b857",
  },
  {
    id: "romance-rose",
    name: "Romance Rose",
    image: "/cakes/romance-rose.png",
    flavor: "Damask rosewater buttercream with blush berry compote",
    description: "Soft floral patisserie crafted for romantic birthdays and dates.",
    accent: "#b75d72",
    spongeHex: "#f2c6ce",
    frostingHex: "#fce9ed",
    dripHex: "#d97a90",
    garnishHex: "#b8435e",
  },
];

// Arrangement slot presets for up to 11 flowers nestled in the greenery crown
export const ARRANGEMENT_PRESETS: FlowerSlot[][] = [
  [
    { x: 0, y: 44, rotate: 2, scale: 1.14, zIndex: 16 },
    { x: -16, y: 39, rotate: -14, scale: 0.96, zIndex: 13 },
    { x: 16, y: 39, rotate: 14, scale: 0.96, zIndex: 13 },
    { x: -7, y: 29, rotate: -6, scale: 0.94, zIndex: 11 },
    { x: 9, y: 30, rotate: 8, scale: 0.94, zIndex: 11 },
    { x: -24, y: 44, rotate: -22, scale: 0.88, zIndex: 12 },
    { x: 24, y: 44, rotate: 22, scale: 0.88, zIndex: 12 },
    { x: -13, y: 49, rotate: -10, scale: 1.0, zIndex: 14 },
    { x: 13, y: 49, rotate: 10, scale: 1.0, zIndex: 14 },
    { x: 0, y: 24, rotate: 0, scale: 0.88, zIndex: 10 },
    { x: -1, y: 36, rotate: -3, scale: 1.02, zIndex: 15 },
  ],
  [
    { x: -3, y: 43, rotate: -4, scale: 1.12, zIndex: 16 },
    { x: 14, y: 38, rotate: 12, scale: 0.98, zIndex: 13 },
    { x: -17, y: 38, rotate: -13, scale: 0.98, zIndex: 13 },
    { x: 7, y: 27, rotate: 6, scale: 0.92, zIndex: 11 },
    { x: -9, y: 28, rotate: -8, scale: 0.92, zIndex: 11 },
    { x: 24, y: 43, rotate: 21, scale: 0.88, zIndex: 12 },
    { x: -24, y: 44, rotate: -21, scale: 0.88, zIndex: 12 },
    { x: 11, y: 49, rotate: 8, scale: 1.0, zIndex: 14 },
    { x: -12, y: 49, rotate: -8, scale: 1.0, zIndex: 14 },
    { x: 1, y: 23, rotate: 3, scale: 0.86, zIndex: 10 },
    { x: 3, y: 35, rotate: 4, scale: 1.02, zIndex: 15 },
  ],
  [
    { x: 2, y: 45, rotate: 1, scale: 1.14, zIndex: 16 },
    { x: -15, y: 41, rotate: -15, scale: 0.96, zIndex: 14 },
    { x: 15, y: 41, rotate: 15, scale: 0.96, zIndex: 14 },
    { x: -8, y: 31, rotate: -7, scale: 0.95, zIndex: 12 },
    { x: 8, y: 31, rotate: 7, scale: 0.95, zIndex: 12 },
    { x: -23, y: 46, rotate: -23, scale: 0.86, zIndex: 11 },
    { x: 23, y: 46, rotate: 23, scale: 0.86, zIndex: 11 },
    { x: -1, y: 24, rotate: -2, scale: 0.88, zIndex: 10 },
    { x: -12, y: 49, rotate: -11, scale: 0.98, zIndex: 13 },
    { x: 12, y: 49, rotate: 11, scale: 0.98, zIndex: 13 },
    { x: 0, y: 37, rotate: 2, scale: 1.04, zIndex: 15 },
  ],
];

export function getFlowerById(id: string): FlowerItem | undefined {
  return FLOWERS.find((f) => f.id === id);
}

export function getGreeneryById(id: string): GreeneryItem {
  return GREENERY_OPTIONS.find((g) => g.id === id) ?? GREENERY_OPTIONS[0];
}

export function getWrapById(id: string): WrapItem {
  return WRAP_OPTIONS.find((w) => w.id === id) ?? WRAP_OPTIONS[0];
}

export function getEnvelopeById(id: string): EnvelopeItem {
  return ENVELOPE_OPTIONS.find((e) => e.id === id) ?? ENVELOPE_OPTIONS[0];
}
