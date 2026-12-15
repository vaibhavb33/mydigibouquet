import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { VirtualCakeStudio } from "@/components/studio/VirtualCakeStudio";
import type { CakeStepKey } from "@/components/cake/CakeStepper";
import { breadcrumbJsonLd, buildMetadata, webAppJsonLd } from "@/lib/seo";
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
    title: "Create a 3D Virtual Birthday Cake Free With Candles | MyDigibouquet",
    description:
      "Design an interactive 3D virtual birthday cake online free on MyDigibouquet. Pick from five flavors, customize Classic or Number candles, make a wish, and share your link.",
    keywords: [
      "virtual birthday cake with name and candles online free",
      "3D online birthday cake maker",
      "send a virtual birthday cake online free",
    ],
  },
  candles: {
    title: "Customize Cake Candles & Numbers (Step 2 of 5) | MyDigibouquet",
    description:
      "Choose Classic or Number candles in four styles and eight vibrant colors for your virtual birthday cake.",
    keywords: [
      "virtual birthday cake candles",
      "number candles online cake",
      "custom birthday candles",
    ],
  },
  preview: {
    title: "Preview 3D Cake & Make a Wish (Step 3 of 5) | MyDigibouquet",
    description:
      "Rotate your 3D virtual cake, tap the magic star wand to make a wish, and light your candles under a starry sky.",
    keywords: [
      "interactive 3D birthday cake preview",
      "make a wish virtual candles",
    ],
  },
  card: {
    title: "Write Your Virtual Cake Card & Music (Step 4 of 5) | MyDigibouquet",
    description:
      "Select an envelope design, write a handwritten birthday note, and add photos, YouTube video, voice note, or background music.",
    keywords: [
      "virtual birthday cake greeting card",
      "personalized birthday cake note",
    ],
  },
  share: {
    title: "Share Your Virtual Cake Link & QR Code (Step 5 of 5) | MyDigibouquet",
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
  const typedStep = step as CakeStepKey;
  const seo = CAKE_STEP_SEO[typedStep];
  return buildMetadata({
    title: seo.title,
    description: seo.description,
    path: `/virtual-cake/create/${step}`,
    noIndex: typedStep !== "cake",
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
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Virtual Cake", path: "/virtual-cake" },
          { name: "3D Cake Studio", path: "/virtual-cake/create/cake" },
        ])}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4 py-14 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              3D Virtual Cake Studio
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              {typedStep === "cake"
                ? "Choose Your Virtual Birthday Cake"
                : typedStep === "candles"
                ? "Customize Your Cake Candles"
                : typedStep === "preview"
                ? "Preview Your 3D Birthday Cake and Make a Wish"
                : typedStep === "card"
                ? "Finish the card"
                : "Your Virtual Cake is ready to share"}
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#4a3629]/80">
              {seo.description}
            </p>
          </div>
        }
      >
        <VirtualCakeStudio step={typedStep} />
      </Suspense>

      {typedStep === "cake" && (
        <section
          aria-label="3D Virtual Cake Studio Overview"
          className="mx-auto max-w-5xl px-3 pb-10 sm:px-6"
        >
          <div className="rounded-3xl border border-[#4a3629]/12 bg-[#fffcf6] p-5 text-sm text-[#4a3629]/85 sm:p-7">
            <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
              Inside the MyDigibouquet 3D Virtual Birthday Cake Studio
            </h2>
            <p className="mt-2 leading-relaxed">
              Every virtual cake renders in interactive 3D: rotate your frosted
              cake, top it with either 1–12 Classic Candles (Plain, Spiral, Polka
              Dot, or Two-Tone) or 0–99 Number Candles across eight colors, and
              tap the star wand for a 5-second starry-night wish reveal. Attach a
              handwritten birthday letter, photo memories, music, and an
              optional PIN before sharing anywhere for free.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#467444]">
              <Link href="/virtual-cake" className="underline underline-offset-4">
                Virtual Cake Overview &amp; FAQs
              </Link>
              <Link
                href="/gallery/bright-birthday"
                className="underline underline-offset-4"
              >
                Pair with Bright Birthday Flowers
              </Link>
              <Link
                href="/create/color/flowers"
                className="underline underline-offset-4"
              >
                Open Digital Bouquet Studio
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
