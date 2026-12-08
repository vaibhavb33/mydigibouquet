import type { StudioMode } from "@/data/bouquet-data";
import { getGalleryStyleBySlug } from "@/data/gallery-data";

export interface BouquetDraft {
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
  youtubeUrl: string;
  photos: string[];
  voiceNoteDataUrl: string;
  lastShareSlug?: string;
}

export function defaultDraft(mode: StudioMode, templateSlug?: string | null): BouquetDraft {
  const template = templateSlug ? getGalleryStyleBySlug(templateSlug) : undefined;
  if (template) {
    return {
      mode,
      bloomIds: [...template.bloomIds],
      greeneryId: template.greeneryId,
      arrangementIndex: 0,
      arrangementSeed: 1,
      wrapId: template.wrapId,
      envelopeId: template.envelopeId,
      recipient: template.sampleRecipient,
      message: template.sampleMessage,
      sender: template.sampleSender,
      musicId: template.musicId,
      youtubeUrl: "",
      photos: [],
      voiceNoteDataUrl: "",
    };
  }

  return {
    mode,
    bloomIds: [],
    greeneryId: "sage",
    arrangementIndex: 0,
    arrangementSeed: 0,
    wrapId: "blush",
    envelopeId: "signature-note",
    recipient: "",
    message: "",
    sender: "",
    musicId: "melancholy",
    youtubeUrl: "",
    photos: [],
    voiceNoteDataUrl: "",
  };
}

export function loadDraft(mode: StudioMode, templateSlug?: string | null): BouquetDraft {
  if (typeof window === "undefined") {
    return defaultDraft(mode, templateSlug);
  }
  if (templateSlug) {
    const seeded = defaultDraft(mode, templateSlug);
    saveDraft(seeded);
    return seeded;
  }
  try {
    const raw = window.sessionStorage.getItem(`digibouquet_draft_${mode}`);
    if (!raw) return defaultDraft(mode);
    const parsed = JSON.parse(raw) as Partial<BouquetDraft>;
    return { ...defaultDraft(mode), ...parsed, mode };
  } catch {
    return defaultDraft(mode);
  }
}

export function saveDraft(draft: BouquetDraft): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      `digibouquet_draft_${draft.mode}`,
      JSON.stringify(draft)
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function clearDraft(mode: StudioMode): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(`digibouquet_draft_${mode}`);
  } catch {
    // Ignore
  }
}
