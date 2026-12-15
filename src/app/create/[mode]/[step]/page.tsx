import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BouquetStudioView } from "@/components/studio/BouquetStudioView";
import type { StudioStepKey } from "@/components/studio/StudioStepper";
import type { StudioMode } from "@/data/bouquet-data";
import { breadcrumbJsonLd, buildMetadata, webAppJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const VALID_MODES: StudioMode[] = ["color", "gold"];
const VALID_STEPS: StudioStepKey[] = [
  "flowers",
  "greenery",
  "bouquet",
  "card",
  "share",
];

const STEP_SEO: Record<
  StudioStepKey,
  { title: string; description: string; keywords: string[] }
> = {
  flowers: {
    title: "Make Your Own Digital Bouquet Free — Pick 6 to 11 Blooms | MyDigibouquet",
    description:
      "Design your own digital flower bouquet online free on MyDigibouquet. Pick 6 to 11 roses, peonies, tulips, lilies, orchids, or sunflowers, add music and a handwritten card.",
    keywords: [
      "make your own digital bouquet",
      "design your own digital bouquet free",
      "virtual flower stem picker",
      "custom digital bouquet maker",
    ],
  },
  greenery: {
    title: "Choose Bouquet Greenery & Foliage (Step 2 of 5) | MyDigibouquet",
    description:
      "Pair your digital blooms with Sage, Olive, Eucalyptus, or Baby's Breath greenery and a hand-tied ribbon bow.",
    keywords: [
      "bouquet greenery and foliage",
      "eucalyptus sage olive baby's breath",
    ],
  },
  bouquet: {
    title: "Shape & Arrange Your Digital Bouquet (Step 3 of 5) | MyDigibouquet",
    description:
      "Shuffle flower placements and switch greenery styles to craft your ideal hand-tied virtual bouquet silhouette.",
    keywords: ["arrange virtual flower bouquet", "custom bouquet layout"],
  },
  card: {
    title: "Write Your Bouquet Card & Add Media (Step 4 of 5) | MyDigibouquet",
    description:
      "Choose paper wrap, envelope design, handwritten greeting message, photos, YouTube link, voice note, and background music.",
    keywords: [
      "digital bouquet greeting card",
      "personalized virtual flower note",
    ],
  },
  share: {
    title: "Share Your Digital Bouquet Link & QR Code (Step 5 of 5) | MyDigibouquet",
    description:
      "Preview your wrapped bouquet and envelope animation, export a PNG keepsake, and generate a shareable link or QR code.",
    keywords: ["share digital bouquet link", "send virtual flowers QR code"],
  },
};

export function generateStaticParams() {
  return VALID_MODES.flatMap((mode) =>
    VALID_STEPS.map((step) => ({ mode, step }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mode: string; step: string }>;
}): Promise<Metadata> {
  const { mode, step } = await params;
  if (
    !VALID_MODES.includes(mode as StudioMode) ||
    !VALID_STEPS.includes(step as StudioStepKey)
  ) {
    return {};
  }

  const typedMode = mode as StudioMode;
  const typedStep = step as StudioStepKey;
  const seo = STEP_SEO[typedStep];
  const prefix = typedMode === "gold" ? "Gold Monochrome — " : "";

  return buildMetadata({
    title: `${prefix}${seo.title}`,
    description: seo.description,
    path: `/create/${typedMode}/${typedStep}`,
    noIndex: typedStep !== "flowers",
    keywords: [
      ...seo.keywords,
      typedMode === "gold" ? "gold digital bouquet" : "color digital bouquet",
    ],
  });
}

export default async function StudioStepPage({
  params,
}: {
  params: Promise<{ mode: string; step: string }>;
}) {
  const { mode, step } = await params;

  if (
    !VALID_MODES.includes(mode as StudioMode) ||
    !VALID_STEPS.includes(step as StudioStepKey)
  ) {
    notFound();
  }

  const typedMode = mode as StudioMode;
  const typedStep = step as StudioStepKey;
  const seo = STEP_SEO[typedStep];
  const studioLabel =
    typedMode === "gold" ? "Gold Bouquet Studio" : "Color Bouquet Studio";

  return (
    <>
      <JsonLd
        data={webAppJsonLd(
          `MyDigibouquet ${studioLabel}`,
          seo.description,
          `/create/${typedMode}/${typedStep}`
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Create", path: "/create" },
          { name: studioLabel, path: `/create/${typedMode}/flowers` },
        ])}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4 py-12 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              {studioLabel}
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              {typedStep === "flowers"
                ? "Pick 6 to 11 blooms"
                : typedStep === "greenery"
                ? "Choose your foliage"
                : typedStep === "bouquet"
                ? "Shape your bouquet"
                : typedStep === "card"
                ? "Finish the card"
                : "Your bouquet is ready to share"}
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#4a3629]/80">
              {seo.description}
            </p>
          </div>
        }
      >
        <BouquetStudioView mode={typedMode} step={typedStep} />
      </Suspense>

      {typedStep === "flowers" && (
        <section
          aria-label="Digital Bouquet Studio Guide"
          className="mx-auto max-w-5xl px-3 pb-10 sm:px-6"
        >
          <div className="rounded-3xl border border-[#4a3629]/12 bg-[#fffcf6] p-5 text-sm text-[#4a3629]/85 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
              How to compose a memorable{" "}
              {typedMode === "gold" ? "Gold Monochrome" : "Color"} digital bouquet
            </h2>
            <p className="mt-2 leading-relaxed">
              Mix 6 to 11 illustrated blooms across 12 flower varieties—including
              roses, peonies, tulips, anemones, carnations, lilies, sunflowers,
              orchids, dahlias, ranunculus, daisies, and zinnias. Once you pick
              your stems, choose foliage (Sage, Olive, Eucalyptus, or Baby&apos;s
              Breath), adjust stem layering, personalize an envelope letter with
              music, photos, or a voice note, and share an instant free link on
              WhatsApp, iMessage, or email.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#467444]">
              <Link href="/flowers" className="underline underline-offset-4">
                Read Flower Meanings Guide
              </Link>
              <Link href="/gallery" className="underline underline-offset-4">
                Browse Curated Mood Templates
              </Link>
              <Link
                href={
                  typedMode === "gold"
                    ? "/create/color/flowers"
                    : "/create/gold/flowers"
                }
                className="underline underline-offset-4"
              >
                Switch to {typedMode === "gold" ? "Color" : "Gold"} Edition
              </Link>
              <Link
                href="/virtual-cake/create/cake"
                className="underline underline-offset-4"
              >
                Try 3D Virtual Cake Studio
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
