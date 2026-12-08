import { NextRequest, NextResponse } from "next/server";
import { getCreationBySlug, hashPin } from "@/lib/bouquet-store";
import { decodeShareToken } from "@/lib/share-token";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const token = req.nextUrl.searchParams.get("d");
  const item = getCreationBySlug(slug) ?? decodeShareToken(token);
  if (!item) {
    return NextResponse.json({ error: "Creation not found." }, { status: 404 });
  }

  if (item.kind === "bouquet" && item.pinHash) {
    return NextResponse.json({
      slug: item.slug,
      kind: item.kind,
      locked: true,
      sender: item.sender,
      recipient: item.recipient,
    });
  }

  return NextResponse.json({ locked: false, item });
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const body = await req.json().catch(() => ({}));
  const token =
    typeof body.d === "string"
      ? body.d
      : req.nextUrl.searchParams.get("d");

  const item = getCreationBySlug(slug) ?? decodeShareToken(token);
  if (!item) {
    return NextResponse.json({ error: "Creation not found." }, { status: 404 });
  }

  if (item.kind === "bouquet" && item.pinHash) {
    const attempt = typeof body.pin === "string" ? body.pin : "";
    if (!attempt || hashPin(attempt) !== item.pinHash) {
      return NextResponse.json({ error: "Incorrect PIN." }, { status: 403 });
    }
  }

  // Strip pinHash before sending to client
  if (item.kind === "bouquet") {
    const safeItem = { ...item };
    delete safeItem.pinHash;
    return NextResponse.json({ locked: false, item: safeItem });
  }

  return NextResponse.json({ locked: false, item });
}
