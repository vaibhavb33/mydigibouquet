import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BouquetStudioView } from "@/components/studio/BouquetStudioView";
import type { StudioStepKey } from "@/components/studio/StudioStepper";
import type { StudioMode } from "@/data/bouquet-data";
import { buildMetadata, webAppJsonLd } from "@/lib/seo";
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
    title: "Pick Flowers for Your Digital Bouquet (Step 1 of 5)",
    description:
      "Select 6 to 11 illustrated blooms—roses, peonies, tulips, lilies, orchids, or sunflowers—to design your custom digital flower bouquet online.",
    keywords: [
      "pick flowers for digital bouquet",
      "virtual flower stem selector",
      "custom digital blooms",
    ],
  },
  greenery: {
    title: "Choose Bouquet Greenery & Foliage (Step 2 of 5)",
    description:
      "Pair your digital blooms with Sage, Olive, Eucalyptus, or Baby's Breath greenery and a hand-tied ribbon bow.",
    keywords: [
      "bouquet greenery and foliage",
      "eucalyptus sage olive baby's breath",
    ],
  },
  bouquet: {
    title: "Shape & Arrange Your Digital Bouquet (Step 3 of 5)",
    description:
      "Shuffle flower placements and switch greenery styles to craft your ideal hand-tied virtual bouquet silhouette.",
    keywords: ["arrange virtual flower bouquet", "custom bouquet layout"],
  },
  card: {
    title: "Write Your Bouquet Card & Add Media (Step 4 of 5)",
    description:
      "Choose paper wrap, envelope design, handwritten greeting message, photos, YouTube link, voice note, and background music.",
    keywords: [
      "digital bouquet greeting card",
      "personalized virtual flower note",
    ],
  },
  share: {
    title: "Share Your Digital Bouquet Link & QR Code (Step 5 of 5)",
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

  return (
    <>
      <JsonLd
        data={webAppJsonLd(
          `${typedMode === "gold" ? "Gold" : "Color"} Digital Bouquet Studio`,
          seo.description,
          `/create/${typedMode}/${typedStep}`
        )}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-[#4a3629]/70">
            Loading bouquet studio...
          </div>
        }
      >
        <BouquetStudioView mode={typedMode} step={typedStep} />
      </Suspense>
    </>
  );
}
