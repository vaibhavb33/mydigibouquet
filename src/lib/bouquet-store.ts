import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { CandleStyle, CandleType, StudioMode } from "@/data/bouquet-data";

export interface SavedBouquet {
  slug: string;
  kind: "bouquet";
  mode: StudioMode;
  bloomIds: string[];
  greeneryId: string;
  arrangementIndex: number;
  arrangementSeed: number;
  wrapId: string;
  envelopeId: string;
  recipient: string;
  message: string;
  sender: string;
  musicId: string;
  youtubeUrl?: string;
  photos?: string[];
  voiceNoteDataUrl?: string;
  pinHash?: string;
  createdAt: string;
}

export interface SavedCake {
  slug: string;
  kind: "cake";
  cakeId: string;
  candleType?: CandleType;
  candleStyle?: CandleStyle;
  candleColor?: string;
  candleCount: number;
  candleDigits?: string;
  recipient: string;
  message: string;
  sender: string;
  envelopeId: string;
  musicId: string;
  youtubeUrl?: string;
  photos?: string[];
  voiceNoteDataUrl?: string;
  pinHash?: string;
  createdAt: string;
}

export type SharedCreation = SavedBouquet | SavedCake;

const DATA_DIR =
  process.env.CREATIONS_DATA_DIR || path.join(process.cwd(), "data");
const ITEMS_DIR = path.join(DATA_DIR, "items");
const LEGACY_FILE = path.join(DATA_DIR, "creations.json");

const BASE62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

const globalForStore = globalThis as unknown as {
  __digibouquetMemoryStore?: Record<string, SharedCreation>;
};

const DEFAULT_SEED: Record<string, SharedCreation> = {
  "sample-romance": {
    slug: "sample-romance",
    kind: "bouquet",
    mode: "color",
    bloomIds: ["rose", "rose", "ranunculus", "ranunculus", "lily", "peony", "orchid"],
    greeneryId: "eucalyptus",
    arrangementIndex: 0,
    arrangementSeed: 1,
    wrapId: "blush",
    envelopeId: "cute-love",
    recipient: "My Favorite Person,",
    message:
      "Even across busy days and quiet miles, you are still the warmest part of my week. I picked these blooms for every calm morning ahead.",
    sender: "Always Yours",
    musicId: "violin",
    createdAt: "2026-12-01T10:00:00.000Z",
  },
  "sample-birthday-cake": {
    slug: "sample-birthday-cake",
    kind: "cake",
    cakeId: "strawberry-cream",
    candleCount: 5,
    recipient: "Happy Birthday!",
    message:
      "Make a quiet wish and blow out the candles—wishing you a year full of warmth, laughter, and sunny mornings.",
    sender: "Warmest Wishes",
    envelopeId: "birthday",
    musicId: "glow",
    createdAt: "2026-12-01T10:00:00.000Z",
  },
};

function isSafeSlug(slug: string): boolean {
  return /^[a-zA-Z0-9_-]{3,64}$/.test(slug);
}

function getMemoryStore(): Record<string, SharedCreation> {
  if (!globalForStore.__digibouquetMemoryStore) {
    globalForStore.__digibouquetMemoryStore = { ...DEFAULT_SEED };
  }
  return globalForStore.__digibouquetMemoryStore;
}

export function hashPin(pin: string): string {
  return crypto.createHash("sha256").update(pin.trim()).digest("hex");
}

export function generateSlug(length = 6): string {
  for (let attempt = 0; attempt < 8; attempt++) {
    const bytes = crypto.randomBytes(length);
    let slug = "";
    for (let i = 0; i < length; i++) {
      slug += BASE62[bytes[i] % BASE62.length];
    }
    if (!getCreationBySlug(slug)) {
      return slug;
    }
  }
  return crypto.randomBytes(4).toString("hex");
}

export function saveCreation(creation: SharedCreation): SharedCreation {
  const mem = getMemoryStore();
  mem[creation.slug] = creation;

  if (isSafeSlug(creation.slug)) {
    try {
      fs.mkdirSync(ITEMS_DIR, { recursive: true });
      const target = path.join(ITEMS_DIR, `${creation.slug}.json`);
      const tmp = path.join(
        ITEMS_DIR,
        `.${creation.slug}.${crypto.randomBytes(3).toString("hex")}.tmp`
      );
      fs.writeFileSync(tmp, JSON.stringify(creation), "utf8");
      fs.renameSync(tmp, target);
    } catch {
      // Keep working via in-memory store in read-only runtimes
    }
  }

  return creation;
}

export function getCreationBySlug(slug: string): SharedCreation | null {
  if (!isSafeSlug(slug)) return null;

  const mem = getMemoryStore();
  if (mem[slug]) return mem[slug];

  if (DEFAULT_SEED[slug]) return DEFAULT_SEED[slug];

  try {
    const itemFile = path.join(ITEMS_DIR, `${slug}.json`);
    if (fs.existsSync(itemFile)) {
      const parsed = JSON.parse(
        fs.readFileSync(itemFile, "utf8")
      ) as SharedCreation;
      mem[slug] = parsed;
      return parsed;
    }
  } catch {
    // Ignore read error and fall back to legacy store
  }

  try {
    if (fs.existsSync(LEGACY_FILE)) {
      const legacy = JSON.parse(
        fs.readFileSync(LEGACY_FILE, "utf8")
      ) as Record<string, SharedCreation>;
      if (legacy[slug]) {
        mem[slug] = legacy[slug];
        return legacy[slug];
      }
    }
  } catch {
    // Ignore malformed legacy store
  }

  return null;
}
