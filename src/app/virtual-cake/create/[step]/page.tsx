import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { VirtualCakeStudio } from "@/components/studio/VirtualCakeStudio";
import type { CakeStepKey } from "@/components/cake/CakeStepper";
import { buildMetadata, webAppJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

const VALID_CAKE_STEPS: CakeStepKey[] = [
  "cake",
  "candles",
  "preview",
  "card",
  "share",
];

const CAKE_STEP_SEO: Record<
  CakeStepKey,
  { title: string; description: string; keywords: string[] }
> = {
  cake: {
    title: "Choose Your 3D Virtual Birthday Cake (Step 1 of 5)",
    description:
      "Pick from five interactive 3D virtual birthday cakes—Strawberry Cream, Midnight Cocoa, Matcha, Honey Gold, and Romance Rose.",
    keywords: [
      "choose virtual birthday cake",
      "3D online birthday cake maker",
      "custom digital cake studio",
    ],
  },
  candles: {
    title: "Customize Cake Candles & Numbers (Step 2 of 5)",
    description:
      "Choose Classic or Number candles in four styles and eight vibrant colors for your virtual birthday cake.",
    keywords: [
      "virtual birthday cake candles",
      "number candles online cake",
      "custom birthday candles",
    ],
  },
  preview: {
    title: "Preview 3D Cake & Make a Wish (Step 3 of 5)",
    description:
      "Rotate your 3D virtual cake, tap the magic star wand to make a wish, and light your candles under a starry sky.",
    keywords: [
      "interactive 3D birthday cake preview",
      "make a wish virtual candles",
    ],
  },
  card: {
    title: "Write Your Virtual Cake Card & Music (Step 4 of 5)",
    description:
      "Select an envelope design, write a handwritten birthday note, and add photos, YouTube video, voice note, or background music.",
    keywords: [
      "virtual birthday cake greeting card",
      "personalized birthday cake note",
    ],
  },
  share: {
    title: "Share Your Virtual Cake Link & QR Code (Step 5 of 5)",
    description:
      "Generate an instant shareable link, downloadable QR code, or PNG keepsake for your interactive 3D virtual birthday cake.",
    keywords: ["share virtual birthday cake link", "send digital cake QR code"],
  },
};

export function generateStaticParams() {
  return VALID_CAKE_STEPS.map((step) => ({ step }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ step: string }>;
}): Promise<Metadata> {
  const { step } = await params;
  if (!VALID_CAKE_STEPS.includes(step as CakeStepKey)) {
    return {};
  }
  const seo = CAKE_STEP_SEO[step as CakeStepKey];
  return buildMetadata({
    title: `${seo.title} | MyDigibouquet`,
    description: seo.description,
    path: `/virtual-cake/create/${step}`,
    keywords: seo.keywords,
    ogImage: "/cakes/strawberry-cream.png",
  });
}

export default async function VirtualCakeStepPage({
  params,
}: {
  params: Promise<{ step: string }>;
}) {
  const { step } = await params;
  if (!VALID_CAKE_STEPS.includes(step as CakeStepKey)) {
    notFound();
  }

  const typedStep = step as CakeStepKey;
  const seo = CAKE_STEP_SEO[typedStep];

  return (
    <>
      <JsonLd
        data={webAppJsonLd(
          "MyDigibouquet 3D Virtual Cake Studio",
          seo.description,
          `/virtual-cake/create/${typedStep}`
        )}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-[#4a3629]/70">
            Loading 3D cake studio...
          </div>
        }
      >
        <VirtualCakeStudio step={typedStep} />
      </Suspense>
    </>
  );
}
