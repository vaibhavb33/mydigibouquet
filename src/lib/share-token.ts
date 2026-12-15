import zlib from "zlib";
import {
  CANDLE_COLORS,
  CANDLE_STYLES,
  ENVELOPE_OPTIONS,
  FLOWERS,
  GREENERY_OPTIONS,
  MUSIC_TRACKS,
  VIRTUAL_CAKES,
  WRAP_OPTIONS,
  type CandleStyle,
} from "@/data/bouquet-data";
import {
  getCreationBySlug,
  type SavedBouquet,
  type SavedCake,
  type SharedCreation,
} from "./bouquet-store";

const MAX_TOKEN_BYTES = 16 * 1024;
const CLEAN = (s: string | undefined) => (s || "").replace(/\0/g, "");

function encodeCompactBinary(creation: SharedCreation): Buffer | null {
  const cleanRecipient = CLEAN(creation.recipient);
  const cleanMessage = CLEAN(creation.message);
  const cleanSender = CLEAN(creation.sender);
  const cleanYt = CLEAN(creation.youtubeUrl);

  const envIdx = Math.max(
    0,
    ENVELOPE_OPTIONS.findIndex((e) => e.id === creation.envelopeId)
  );
  const musicIdx = Math.max(
    0,
    MUSIC_TRACKS.findIndex((m) => m.id === creation.musicId)
  );
  const pinBuf =
    creation.pinHash && /^[a-f0-9]{64}$/i.test(creation.pinHash)
      ? Buffer.from(creation.pinHash, "hex")
      : null;

  const textParts = cleanYt
    ? `${cleanRecipient}\0${cleanMessage}\0${cleanSender}\0${cleanYt}`
    : `${cleanRecipient}\0${cleanMessage}\0${cleanSender}`;
  const textBuf = Buffer.from(textParts, "utf8");
  const slugBuf = Buffer.from(CLEAN(creation.slug).slice(0, 12), "ascii");

  if (creation.kind === "bouquet") {
    const greeneryIdx = Math.max(
      0,
      GREENERY_OPTIONS.findIndex((g) => g.id === creation.greeneryId)
    );
    const wrapIdx = Math.max(
      0,
      WRAP_OPTIONS.findIndex((w) => w.id === creation.wrapId)
    );
    const bloomNums = creation.bloomIds.slice(0, 11).map((id) => {
      const idx = FLOWERS.findIndex((f) => f.id === id);
      return idx >= 0 ? idx : 0;
    });
    const nibbleBytes = Math.ceil(bloomNums.length / 2);
    const header = Buffer.alloc(6 + nibbleBytes);

    // Byte 0: kind=1 (bits 0..2), mode=gold? (bit 3), hasPin (bit 4), hasYt (bit 5)
    header[0] =
      1 |
      (creation.mode === "gold" ? 1 << 3 : 0) |
      (pinBuf ? 1 << 4 : 0) |
      (cleanYt ? 1 << 5 : 0);
    // Byte 1: wrap (3 bits) | env (3 bits) | greenery (2 bits)
    header[1] =
      (wrapIdx & 0x07) | ((envIdx & 0x07) << 3) | ((greeneryIdx & 0x03) << 6);
    // Byte 2: music (3 bits) | arrangementIndex (4 bits)
    header[2] = (musicIdx & 0x07) | (((creation.arrangementIndex || 0) & 0x0f) << 3);
    // Byte 3: arrangementSeed (4 bits) | bloomCount (4 bits)
    header[3] =
      ((creation.arrangementSeed || 0) & 0x0f) | ((bloomNums.length & 0x0f) << 4);
    // Byte 4: slugLen
    header[4] = slugBuf.length;
    // Byte 5: nibble count
    header[5] = bloomNums.length;

    for (let i = 0; i < bloomNums.length; i++) {
      const bytePos = 6 + (i >> 1);
      if (i % 2 === 0) {
        header[bytePos] |= bloomNums[i] & 0x0f;
      } else {
        header[bytePos] |= (bloomNums[i] & 0x0f) << 4;
      }
    }

    return Buffer.concat(
      pinBuf ? [header, slugBuf, pinBuf, textBuf] : [header, slugBuf, textBuf]
    );
  }

  // Cake binary format (kind = 2)
  const cakeIdx = Math.max(
    0,
    VIRTUAL_CAKES.findIndex((c) => c.id === creation.cakeId)
  );
  const styleIdx = Math.max(
    0,
    CANDLE_STYLES.findIndex((s) => s.id === (creation.candleStyle || "plain"))
  );
  const colorIdx = Math.max(
    0,
    CANDLE_COLORS.findIndex((c) => c.id === (creation.candleColor || "pink"))
  );
  const isNumber = creation.candleType === "number";
  const digits = (creation.candleDigits || "").replace(/\D/g, "").slice(0, 2);
  const d0 = digits.length >= 1 ? digits.charCodeAt(0) - 48 : 0x0f;
  const d1 = digits.length >= 2 ? digits.charCodeAt(1) - 48 : 0x0f;

  const header = Buffer.alloc(6);
  header[0] =
    2 |
    (isNumber ? 1 << 3 : 0) |
    (pinBuf ? 1 << 4 : 0) |
    (cleanYt ? 1 << 5 : 0);
  header[1] = (cakeIdx & 0x07) | ((envIdx & 0x07) << 3) | ((styleIdx & 0x03) << 6);
  header[2] = (colorIdx & 0x07) | ((musicIdx & 0x07) << 3);
  header[3] = Math.min(12, Math.max(1, creation.candleCount || 5)) & 0x0f;
  header[4] = (d0 & 0x0f) | ((d1 & 0x0f) << 4);
  header[5] = slugBuf.length;

  return Buffer.concat(
    pinBuf ? [header, slugBuf, pinBuf, textBuf] : [header, slugBuf, textBuf]
  );
}

function decodeCompactBinary(raw: Buffer): SharedCreation | null {
  try {
    if (raw.length < 7) return null;
    const kindCode = raw[0] & 0x07;
    const hasPin = Boolean(raw[0] & (1 << 4));
    const hasYt = Boolean(raw[0] & (1 << 5));

    if (kindCode === 1) {
      const mode = raw[0] & (1 << 3) ? "gold" : "color";
      const wrapIdx = raw[1] & 0x07;
      const envIdx = (raw[1] >> 3) & 0x07;
      const greeneryIdx = (raw[1] >> 6) & 0x03;
      const musicIdx = raw[2] & 0x07;
      const arrangementIndex = (raw[2] >> 3) & 0x0f;
      const arrangementSeed = raw[3] & 0x0f;
      const slugLen = raw[4];
      const bloomCount = Math.min(11, raw[5]);
      const nibbleBytes = Math.ceil(bloomCount / 2);

      let offset = 6;
      if (raw.length < offset + nibbleBytes + slugLen + (hasPin ? 32 : 0)) {
        return null;
      }
      const bloomIds: string[] = [];
      for (let i = 0; i < bloomCount; i++) {
        const b = raw[offset + (i >> 1)];
        const flowerIdx = i % 2 === 0 ? b & 0x0f : (b >> 4) & 0x0f;
        bloomIds.push((FLOWERS[flowerIdx] ?? FLOWERS[0]).id);
      }
      offset += nibbleBytes;
      if (bloomIds.length < 6) return null;

      const slug = raw.subarray(offset, offset + slugLen).toString("ascii") || "shared";
      offset += slugLen;

      let pinHash: string | undefined;
      if (hasPin) {
        pinHash = raw.subarray(offset, offset + 32).toString("hex");
        offset += 32;
      }

      const [recipient, message, sender, yt] = raw
        .subarray(offset)
        .toString("utf8")
        .split("\0");

      const bouquet: SavedBouquet = {
        slug,
        kind: "bouquet",
        mode,
        bloomIds,
        greeneryId: (GREENERY_OPTIONS[greeneryIdx] ?? GREENERY_OPTIONS[0]).id,
        arrangementIndex,
        arrangementSeed,
        wrapId: (WRAP_OPTIONS[wrapIdx] ?? WRAP_OPTIONS[0]).id,
        envelopeId: (ENVELOPE_OPTIONS[envIdx] ?? ENVELOPE_OPTIONS[0]).id,
        recipient: recipient || "Beloved,",
        message: message || "",
        sender: sender || "Secret Admirer",
        musicId: (MUSIC_TRACKS[musicIdx] ?? MUSIC_TRACKS[0]).id,
        youtubeUrl: hasYt && yt ? yt : undefined,
        pinHash,
        createdAt: new Date().toISOString(),
      };
      return bouquet;
    }

    if (kindCode === 2) {
      const isNumber = Boolean(raw[0] & (1 << 3));
      const cakeIdx = raw[1] & 0x07;
      const envIdx = (raw[1] >> 3) & 0x07;
      const styleIdx = (raw[1] >> 6) & 0x03;
      const colorIdx = raw[2] & 0x07;
      const musicIdx = (raw[2] >> 3) & 0x07;
      const candleCount = Math.min(12, Math.max(1, raw[3] & 0x0f));
      const d0 = raw[4] & 0x0f;
      const d1 = (raw[4] >> 4) & 0x0f;
      const slugLen = raw[5];

      let offset = 6;
      if (raw.length < offset + slugLen + (hasPin ? 32 : 0)) {
        return null;
      }
      const slug = raw.subarray(offset, offset + slugLen).toString("ascii") || "cake";
      offset += slugLen;

      let pinHash: string | undefined;
      if (hasPin) {
        pinHash = raw.subarray(offset, offset + 32).toString("hex");
        offset += 32;
      }

      const [recipient, message, sender, yt] = raw
        .subarray(offset)
        .toString("utf8")
        .split("\0");

      const digits = `${d0 <= 9 ? d0 : ""}${d1 <= 9 ? d1 : ""}`;
      const candleStyle = (CANDLE_STYLES[styleIdx]?.id ?? "plain") as CandleStyle;

      const cake: SavedCake = {
        slug,
        kind: "cake",
        cakeId: (VIRTUAL_CAKES[cakeIdx] ?? VIRTUAL_CAKES[0]).id,
        candleType: isNumber ? "number" : "classic",
        candleStyle,
        candleColor: (CANDLE_COLORS[colorIdx] ?? CANDLE_COLORS[0]).id,
        candleCount,
        candleDigits: isNumber ? digits : undefined,
        recipient: recipient || "Happy Birthday!",
        message: message || "",
        sender: sender || "Warmest Wishes",
        envelopeId: (ENVELOPE_OPTIONS[envIdx] ?? ENVELOPE_OPTIONS[0]).id,
        musicId: (MUSIC_TRACKS[musicIdx] ?? MUSIC_TRACKS[0]).id,
        youtubeUrl: hasYt && yt ? yt : undefined,
        pinHash,
        createdAt: new Date().toISOString(),
      };
      return cake;
    }

    return null;
  } catch {
    return null;
  }
}

/**
 * Encodes a bouquet or cake creation into the shortest possible URL-safe token:
 * compact binary ("b") or deflated compact binary ("z"), falling back to legacy
 * JSON deflate if inline small media exists.
 */
export function encodeShareToken(creation: SharedCreation): string {
  const hasSmallInlineMedia =
    (creation.photos &&
      creation.photos.length > 0 &&
      JSON.stringify(creation.photos).length <= 4096) ||
    (creation.voiceNoteDataUrl && creation.voiceNoteDataUrl.length <= 4096);

  if (!hasSmallInlineMedia) {
    const bin = encodeCompactBinary(creation);
    if (bin) {
      const deflated = zlib.deflateRawSync(bin, { level: 9 });
      if (deflated.length < bin.length) {
        return `z${deflated.toString("base64url")}`;
      }
      return `b${bin.toString("base64url")}`;
    }
  }

  const payload: SharedCreation = {
    ...creation,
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
    if (token.startsWith("b")) {
      const raw = Buffer.from(token.slice(1), "base64url");
      return decodeCompactBinary(raw);
    }
    if (token.startsWith("z")) {
      const buf = Buffer.from(token.slice(1), "base64url");
      const raw = zlib.inflateRawSync(buf, { maxOutputLength: 32 * 1024 });
      return decodeCompactBinary(raw);
    }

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

  if (slug.startsWith("b") || slug.startsWith("z")) {
    const decoded = decodeShareToken(slug);
    if (decoded) {
      return getCreationBySlug(decoded.slug) ?? decoded;
    }
  }

  return decodeShareToken(queryToken);
}
