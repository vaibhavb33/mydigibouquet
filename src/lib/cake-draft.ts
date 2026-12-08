import {
  VIRTUAL_CAKES,
  type CandleStyle,
  type CandleType,
} from "@/data/bouquet-data";

export interface CakeDraft {
  cakeId: string;
  candleType: CandleType;
  candleStyle: CandleStyle;
  candleColor: string;
  candleCount: number;
  candleDigits: string;
  envelopeId: string;
  recipient: string;
  message: string;
  sender: string;
  musicId: string;
  youtubeUrl: string;
  photos: string[];
  voiceNoteDataUrl: string;
  lastShareSlug?: string;
}

const STORAGE_KEY = "mydigibouquet_cake_draft";

export function defaultCakeDraft(cakeParam?: string | null): CakeDraft {
  const validCake =
    cakeParam && VIRTUAL_CAKES.some((c) => c.id === cakeParam)
      ? cakeParam
      : "";

  return {
    cakeId: validCake,
    candleType: "classic",
    candleStyle: "plain",
    candleColor: "pink",
    candleCount: 5,
    candleDigits: "",
    envelopeId: "birthday",
    recipient: "",
    message: "",
    sender: "",
    musicId: "glow",
    youtubeUrl: "",
    photos: [],
    voiceNoteDataUrl: "",
  };
}

export function loadCakeDraft(cakeParam?: string | null): CakeDraft {
  if (typeof window === "undefined") {
    return defaultCakeDraft(cakeParam);
  }

  if (cakeParam && VIRTUAL_CAKES.some((c) => c.id === cakeParam)) {
    const existing = loadCakeDraft(null);
    const updated = { ...existing, cakeId: cakeParam };
    saveCakeDraft(updated);
    return updated;
  }

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultCakeDraft(null);
    const parsed = JSON.parse(raw) as Partial<CakeDraft>;
    return { ...defaultCakeDraft(null), ...parsed };
  } catch {
    return defaultCakeDraft(null);
  }
}

export function saveCakeDraft(draft: CakeDraft): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

export function clearCakeDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}
