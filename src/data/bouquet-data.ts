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

export interface CakeItem {
  id: string;
  name: string;
  image: string;
  flavor: string;
  description: string;
  accent: string;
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
    openFrontSvg: "/envelope-style/envelope-open-front.svg",
    openBackSvg: "/envelope-style/envelope-open-back.svg",
    description: "Our heirloom cream envelope sealed with botanical warmth.",
  },
  {
    id: "envelope",
    name: "Envelope",
    closedSvg: "/envelope-style/envelope-closed.svg",
    openFrontSvg: "/envelope-style/envelope-open-front.svg",
    openBackSvg: "/envelope-style/envelope-open-back.svg",
    description: "Classic folded stationery envelope with animated open flap.",
  },
  {
    id: "gift",
    name: "Gift",
    closedSvg: "/envelope-style/gift-closed.svg",
    openFrontSvg: "/envelope-style/envelope-open-front.svg",
    openBackSvg: "/envelope-style/envelope-open-back.svg",
    description: "Ribbon-wrapped keepsake envelope for celebrations and milestones.",
  },
  {
    id: "cute-love",
    name: "Cute Love",
    closedSvg: "/envelope-style/cute-love-closed.svg",
    openFrontSvg: "/envelope-style/envelope-open-front.svg",
    openBackSvg: "/envelope-style/envelope-open-back.svg",
    description: "Playful heart-sealed note made for love letters and anniversaries.",
  },
  {
    id: "violet",
    name: "Violet",
    closedSvg: "/envelope-style/violet-closed.svg",
    openFrontSvg: "/envelope-style/envelope-open-front.svg",
    openBackSvg: "/envelope-style/envelope-open-back.svg",
    description: "Deep plum-violet stationery for poetic and evening messages.",
  },
  {
    id: "birthday",
    name: "Birthday",
    closedSvg: "/envelope-style/birthday-closed.svg",
    openFrontSvg: "/envelope-style/envelope-open-front.svg",
    openBackSvg: "/envelope-style/envelope-open-back.svg",
    description: "Festive celebratory envelope designed for birthday wishes.",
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
  },
  {
    id: "midnight-cocoa",
    name: "Midnight Cocoa",
    image: "/cakes/midnight-cocoa.png",
    flavor: "Rich dark chocolate ganache with velvet cocoa crumb",
    description: "Deep, celebratory indulgence for late-night birthday wishes.",
    accent: "#5a3d31",
  },
  {
    id: "matcha",
    name: "Matcha",
    image: "/cakes/matcha.png",
    flavor: "Ceremonial Uji matcha cream with delicate sponge",
    description: "Calm botanical sweetness with modern patisserie elegance.",
    accent: "#467444",
  },
  {
    id: "honey-gold",
    name: "Honey Gold",
    image: "/cakes/honey-gold.png",
    flavor: "Wildflower honey sponge with toasted caramel glaze",
    description: "Warm golden tones crafted for milestone toasts and anniversaries.",
    accent: "#c8a96e",
  },
  {
    id: "romance-rose",
    name: "Romance Rose",
    image: "/cakes/romance-rose.png",
    flavor: "Damask rosewater buttercream with blush berry compote",
    description: "Soft floral patisserie crafted for romantic birthdays and dates.",
    accent: "#b75d72",
  },
];

// Arrangement slot presets for up to 11 flowers in a hand-tied cluster
export const ARRANGEMENT_PRESETS: FlowerSlot[][] = [
  [
    { x: 0, y: 12, rotate: 0, scale: 1.02, zIndex: 12 },
    { x: -16, y: 16, rotate: -14, scale: 0.96, zIndex: 11 },
    { x: 16, y: 16, rotate: 14, scale: 0.96, zIndex: 11 },
    { x: -27, y: 24, rotate: -24, scale: 0.9, zIndex: 9 },
    { x: 27, y: 24, rotate: 24, scale: 0.9, zIndex: 9 },
    { x: -9, y: 26, rotate: -7, scale: 1.0, zIndex: 14 },
    { x: 9, y: 26, rotate: 7, scale: 1.0, zIndex: 14 },
    { x: 0, y: 34, rotate: 2, scale: 1.04, zIndex: 16 },
    { x: -19, y: 35, rotate: -18, scale: 0.94, zIndex: 13 },
    { x: 19, y: 35, rotate: 18, scale: 0.94, zIndex: 13 },
    { x: 0, y: 20, rotate: -3, scale: 0.98, zIndex: 10 },
  ],
  [
    { x: -7, y: 11, rotate: -8, scale: 1.0, zIndex: 11 },
    { x: 11, y: 14, rotate: 11, scale: 0.98, zIndex: 11 },
    { x: -24, y: 20, rotate: -22, scale: 0.92, zIndex: 10 },
    { x: 25, y: 21, rotate: 20, scale: 0.92, zIndex: 10 },
    { x: 2, y: 23, rotate: 3, scale: 1.05, zIndex: 15 },
    { x: -14, y: 29, rotate: -12, scale: 0.98, zIndex: 14 },
    { x: 15, y: 30, rotate: 13, scale: 0.97, zIndex: 14 },
    { x: -28, y: 33, rotate: -27, scale: 0.88, zIndex: 9 },
    { x: 27, y: 34, rotate: 26, scale: 0.88, zIndex: 9 },
    { x: -4, y: 36, rotate: -4, scale: 1.02, zIndex: 16 },
    { x: 8, y: 37, rotate: 6, scale: 1.0, zIndex: 15 },
  ],
  [
    { x: 0, y: 10, rotate: 4, scale: 0.98, zIndex: 10 },
    { x: -18, y: 14, rotate: -16, scale: 0.94, zIndex: 11 },
    { x: 18, y: 15, rotate: 16, scale: 0.94, zIndex: 11 },
    { x: -9, y: 21, rotate: -6, scale: 1.03, zIndex: 13 },
    { x: 10, y: 22, rotate: 8, scale: 1.02, zIndex: 13 },
    { x: -26, y: 27, rotate: -25, scale: 0.9, zIndex: 12 },
    { x: 26, y: 28, rotate: 25, scale: 0.9, zIndex: 12 },
    { x: 0, y: 30, rotate: -2, scale: 1.06, zIndex: 16 },
    { x: -15, y: 36, rotate: -13, scale: 0.95, zIndex: 14 },
    { x: 15, y: 36, rotate: 14, scale: 0.95, zIndex: 14 },
    { x: 2, y: 18, rotate: 1, scale: 0.97, zIndex: 12 },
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
