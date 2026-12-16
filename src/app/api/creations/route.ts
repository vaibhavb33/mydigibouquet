import os from "os";
import { NextRequest, NextResponse } from "next/server";
import {
  generateSlug,
  hashPin,
  saveCreation,
  type SavedBouquet,
  type SavedCake,
  type SharedCreation,
} from "@/lib/bouquet-store";
import { encodeShareToken } from "@/lib/share-token";
import { SITE_URL } from "@/lib/seo";

function detectLanIp(): string | null {
  try {
    const nets = os.networkInterfaces();
    for (const entries of Object.values(nets)) {
      if (!entries) continue;
      for (const net of entries) {
        if (net.family === "IPv4" && !net.internal) {
          return net.address;
        }
      }
    }
  } catch {
    // Ignore in restricted runtimes
  }
  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const kind = body.kind === "cake" ? "cake" : "bouquet";
    const slug = generateSlug();
    const createdAt = new Date().toISOString();
    let saved: SharedCreation;

    if (kind === "cake") {
      const rawPin = typeof body.pin === "string" ? body.pin.trim() : "";
      const cake: SavedCake = {
        slug,
        kind: "cake",
        cakeId: String(body.cakeId || "strawberry-cream"),
        candleType: body.candleType === "number" ? "number" : "classic",
        candleStyle:
          body.candleStyle === "spiral" ||
          body.candleStyle === "polka" ||
          body.candleStyle === "two-tone"
            ? body.candleStyle
            : "plain",
        candleColor: String(body.candleColor || "pink"),
        candleCount: Math.min(12, Math.max(1, Number(body.candleCount) || 5)),
        candleDigits:
          typeof body.candleDigits === "string"
            ? body.candleDigits.replace(/\D/g, "").slice(0, 2)
            : undefined,
        recipient:
          typeof body.recipient === "string" ? body.recipient.slice(0, 80) : "",
        message:
          typeof body.message === "string" ? body.message.slice(0, 1500) : "",
        sender: typeof body.sender === "string" ? body.sender.slice(0, 80) : "",
        envelopeId:
          typeof body.envelopeId === "string" ? body.envelopeId : "",
        musicId: typeof body.musicId === "string" ? body.musicId : "",
        youtubeUrl:
          typeof body.youtubeUrl === "string"
            ? body.youtubeUrl.slice(0, 200)
            : undefined,
        photos: Array.isArray(body.photos)
          ? body.photos.filter((p: unknown) => typeof p === "string").slice(0, 5)
          : undefined,
        voiceNoteDataUrl:
          typeof body.voiceNoteDataUrl === "string"
            ? body.voiceNoteDataUrl
            : undefined,
        pinHash: rawPin ? hashPin(rawPin) : undefined,
        createdAt,
      };
      saved = saveCreation(cake);
    } else {
      const rawBlooms = Array.isArray(body.bloomIds) ? body.bloomIds : [];
      const bloomIds = rawBlooms.map(String).slice(0, 11);
      if (bloomIds.length < 6) {
        return NextResponse.json(
          { error: "Please pick between 6 and 11 blooms before sharing." },
          { status: 400 }
        );
      }

      const rawPin = typeof body.pin === "string" ? body.pin.trim() : "";
      const bouquet: SavedBouquet = {
        slug,
        kind: "bouquet",
        mode: body.mode === "gold" ? "gold" : "color",
        bloomIds,
        greeneryId: String(body.greeneryId || "sage"),
        arrangementIndex: Number(body.arrangementIndex) || 0,
        arrangementSeed: Number(body.arrangementSeed) || 0,
        wrapId: typeof body.wrapId === "string" ? body.wrapId : "",
        envelopeId: typeof body.envelopeId === "string" ? body.envelopeId : "",
        recipient:
          typeof body.recipient === "string" ? body.recipient.slice(0, 80) : "",
        message:
          typeof body.message === "string" ? body.message.slice(0, 1500) : "",
        sender: typeof body.sender === "string" ? body.sender.slice(0, 80) : "",
        musicId: typeof body.musicId === "string" ? body.musicId : "",
        youtubeUrl:
          typeof body.youtubeUrl === "string" ? body.youtubeUrl.slice(0, 200) : undefined,
        photos: Array.isArray(body.photos)
          ? body.photos.filter((p: unknown) => typeof p === "string").slice(0, 5)
          : undefined,
        voiceNoteDataUrl:
          typeof body.voiceNoteDataUrl === "string"
            ? body.voiceNoteDataUrl
            : undefined,
        pinHash: rawPin ? hashPin(rawPin) : undefined,
        createdAt,
      };
      saved = saveCreation(bouquet);
    }

    const forwardedHost = (
      req.headers.get("x-forwarded-host") ||
      req.headers.get("host") ||
      ""
    )
      .split(",")[0]
      .trim();
    const forwardedProto = (
      req.headers.get("x-forwarded-proto") ||
      req.nextUrl.protocol.replace(":", "") ||
      "https"
    )
      .split(",")[0]
      .trim();
    const origin = forwardedHost
      ? `${forwardedProto}://${forwardedHost}`
      : req.nextUrl.origin || SITE_URL;

    // On VPS / local persistent disk, return ultra-short 6-character /s/<slug>.
    // On ephemeral Vercel preview lambdas (without CREATIONS_DATA_DIR), stay stateless.
    const isEphemeralServerless =
      process.env.VERCEL === "1" && !process.env.CREATIONS_DATA_DIR;
    let pathSlug = slug;
    if (isEphemeralServerless) {
      const token = encodeShareToken(saved);
      const isShortBinary = token.startsWith("b") || token.startsWith("z");
      if (token.length <= 1800) {
        pathSlug = isShortBinary ? token : `db-${token}`;
      }
    }
    const sharePath = `/s/${pathSlug}`;

    let networkUrl: string | undefined;
    const rawHostname = (forwardedHost || req.nextUrl.hostname).split(":")[0];
    if (rawHostname === "localhost" || rawHostname === "127.0.0.1") {
      const lanIp = detectLanIp();
      if (lanIp) {
        const portPart = req.nextUrl.port ? `:${req.nextUrl.port}` : "";
        networkUrl = `${req.nextUrl.protocol}//${lanIp}${portPart}${sharePath}`;
      }
    }

    return NextResponse.json(
      {
        slug,
        sharePath,
        url: `${origin}${sharePath}`,
        networkUrl,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to create shareable link. Please check your inputs." },
      { status: 400 }
    );
  }
}
