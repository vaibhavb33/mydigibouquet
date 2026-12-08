import zlib from "zlib";
import {
  getCreationBySlug,
  type SavedBouquet,
  type SavedCake,
  type SharedCreation,
} from "./bouquet-store";

const MAX_TOKEN_BYTES = 16 * 1024;

/**
 * Encodes a bouquet or cake creation into a compact deflate+base64url token
 * so shared links work statelessly across restarts and serverless instances.
 */
export function encodeShareToken(creation: SharedCreation): string {
  const payload: SharedCreation = {
    ...creation,
    // Keep URL length safe if large base64 photos/audio were attached;
    // full media remains available when stored on the originating server.
    photos:
      creation.photos && JSON.stringify(creation.photos).length <= 4096
        ? creation.photos
        : undefined,
    voiceNoteDataUrl:
      creation.voiceNoteDataUrl && creation.voiceNoteDataUrl.length <= 4096
        ? creation.voiceNoteDataUrl
        : undefined,
  };

  const json = JSON.stringify(payload);
  const compressed = zlib.deflateRawSync(Buffer.from(json, "utf8"), {
    level: 9,
  });
  return compressed.toString("base64url");
}

export function decodeShareToken(
  token: string | undefined | null
): SharedCreation | null {
  if (!token || typeof token !== "string" || token.length > MAX_TOKEN_BYTES) {
    return null;
  }
  try {
    const buf = Buffer.from(token, "base64url");
    const inflated = zlib.inflateRawSync(buf, { maxOutputLength: 64 * 1024 });
    const parsed = JSON.parse(inflated.toString("utf8")) as SharedCreation;

    if (!parsed || typeof parsed !== "object" || !parsed.slug) {
      return null;
    }

    if (parsed.kind === "cake") {
      const cake: SavedCake = {
        slug: String(parsed.slug),
        kind: "cake",
        cakeId: String(parsed.cakeId || "strawberry-cream"),
        candleType: parsed.candleType === "number" ? "number" : "classic",
        candleStyle:
          parsed.candleStyle === "spiral" ||
          parsed.candleStyle === "polka" ||
          parsed.candleStyle === "two-tone"
            ? parsed.candleStyle
            : "plain",
        candleColor: String(parsed.candleColor || "pink"),
        candleCount: Math.min(12, Math.max(1, Number(parsed.candleCount) || 5)),
        candleDigits:
          typeof parsed.candleDigits === "string"
            ? parsed.candleDigits.slice(0, 2)
            : undefined,
        recipient: String(parsed.recipient || "Happy Birthday!"),
        message: String(parsed.message || ""),
        sender: String(parsed.sender || "Warmest Wishes"),
        envelopeId: String(parsed.envelopeId || "birthday"),
        musicId: String(parsed.musicId || "glow"),
        youtubeUrl:
          typeof parsed.youtubeUrl === "string" ? parsed.youtubeUrl : undefined,
        photos: Array.isArray(parsed.photos)
          ? parsed.photos.filter((p): p is string => typeof p === "string")
          : undefined,
        voiceNoteDataUrl:
          typeof parsed.voiceNoteDataUrl === "string"
            ? parsed.voiceNoteDataUrl
            : undefined,
        pinHash: typeof parsed.pinHash === "string" ? parsed.pinHash : undefined,
        createdAt: String(parsed.createdAt || new Date().toISOString()),
      };
      return cake;
    }

    if (parsed.kind === "bouquet") {
      const bloomIds = Array.isArray(parsed.bloomIds)
        ? parsed.bloomIds.map(String).slice(0, 11)
        : [];
      if (bloomIds.length < 6) return null;

      const bouquet: SavedBouquet = {
        slug: String(parsed.slug),
        kind: "bouquet",
        mode: parsed.mode === "gold" ? "gold" : "color",
        bloomIds,
        greeneryId: String(parsed.greeneryId || "sage"),
        arrangementIndex: Number(parsed.arrangementIndex) || 0,
        arrangementSeed: Number(parsed.arrangementSeed) || 0,
        wrapId: String(parsed.wrapId || "blush"),
        envelopeId: String(parsed.envelopeId || "signature-note"),
        recipient: String(parsed.recipient || "Beloved,"),
        message: String(parsed.message || ""),
        sender: String(parsed.sender || "Secret Admirer"),
        musicId: String(parsed.musicId || "melancholy"),
        youtubeUrl:
          typeof parsed.youtubeUrl === "string" ? parsed.youtubeUrl : undefined,
        photos: Array.isArray(parsed.photos)
          ? parsed.photos.filter((p): p is string => typeof p === "string")
          : undefined,
        voiceNoteDataUrl:
          typeof parsed.voiceNoteDataUrl === "string"
            ? parsed.voiceNoteDataUrl
            : undefined,
        pinHash: typeof parsed.pinHash === "string" ? parsed.pinHash : undefined,
        createdAt: String(parsed.createdAt || new Date().toISOString()),
      };
      return bouquet;
    }

    return null;
  } catch {
    return null;
  }
}

export function resolveCreation(
  slug: string,
  queryToken?: string | null
): SharedCreation | null {
  const direct = getCreationBySlug(slug);
  if (direct) return direct;

  if (slug.startsWith("db-")) {
    const decoded = decodeShareToken(slug.slice(3));
    if (decoded) {
      return getCreationBySlug(decoded.slug) ?? decoded;
    }
  }

  return decodeShareToken(queryToken);
}
