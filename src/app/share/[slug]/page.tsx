import type { Metadata } from "next";
import { getCreationBySlug } from "@/lib/bouquet-store";
import { decodeShareToken } from "@/lib/share-token";
import { buildMetadata } from "@/lib/seo";
import { ShareRecipientView } from "@/components/ShareRecipientView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ d?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { d } = await searchParams;
  const creation = getCreationBySlug(slug) ?? decodeShareToken(d);

  if (!creation) {
    return buildMetadata({
      title: "Shared Digibouquet | Digital Bouquet",
      description: "Open a personalized digital flower bouquet and handwritten card.",
      path: `/share/${slug}`,
      noIndex: true,
    });
  }

  const label = creation.kind === "cake" ? "Virtual Cake" : "Digibouquet";
  const title = `${creation.sender} sent a ${label} to ${creation.recipient} | Digital Bouquet`;
  const description = `Open your personalized ${label.toLowerCase()} and handwritten card from ${creation.sender}.`;

  return buildMetadata({
    title,
    description,
    path: `/share/${slug}`,
    noIndex: true,
    ogImage:
      creation.kind === "cake"
        ? "/cakes/strawberry-cream.png"
        : "/hero/hero-share-bouquet.webp",
  });
}

export default async function ShareSlugPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ d?: string }>;
}) {
  const { slug } = await params;
  const { d } = await searchParams;
  const raw = getCreationBySlug(slug) ?? decodeShareToken(d);

  if (!raw) {
    return (
      <ShareRecipientView
        slug={slug}
        shareToken={d}
        initialLocked={false}
        initialSender=""
        initialRecipient=""
        initialCreation={null}
      />
    );
  }

  const isLocked = raw.kind === "bouquet" && Boolean(raw.pinHash);
  const safeCreation = isLocked
    ? null
    : raw.kind === "bouquet"
    ? { ...raw, pinHash: undefined }
    : raw;

  return (
    <ShareRecipientView
      slug={slug}
      shareToken={d}
      initialLocked={isLocked}
      initialSender={raw.sender}
      initialRecipient={raw.recipient}
      initialCreation={safeCreation}
    />
  );
}
