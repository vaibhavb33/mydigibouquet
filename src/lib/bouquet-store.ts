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

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "creations.json");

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

function ensureStoreFile(): Record<string, SharedCreation> {
  const mem = globalForStore.__digibouquetMemoryStore ?? {};
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial = { ...DEFAULT_SEED, ...mem };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), "utf8");
      globalForStore.__digibouquetMemoryStore = initial;
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Record<string, SharedCreation>;
    const merged = { ...DEFAULT_SEED, ...parsed, ...mem };
    globalForStore.__digibouquetMemoryStore = merged;
    return merged;
  } catch {
    const fallback = { ...DEFAULT_SEED, ...mem };
    globalForStore.__digibouquetMemoryStore = fallback;
    return fallback;
  }
}

function writeStoreFile(store: Record<string, SharedCreation>): void {
  globalForStore.__digibouquetMemoryStore = store;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), "utf8");
  } catch {
    // Keep working via in-memory store in read-only environments
  }
}

export function hashPin(pin: string): string {
  return crypto.createHash("sha256").update(pin.trim()).digest("hex");
}

export function generateSlug(): string {
  return crypto.randomBytes(5).toString("hex");
}

export function saveCreation(creation: SharedCreation): SharedCreation {
  const store = ensureStoreFile();
  store[creation.slug] = creation;
  writeStoreFile(store);
  return creation;
}

export function getCreationBySlug(slug: string): SharedCreation | null {
  const store = ensureStoreFile();
  return store[slug] ?? null;
}
