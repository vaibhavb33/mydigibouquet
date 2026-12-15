import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Palette } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata, webAppJsonLd, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Digital Bouquet Maker — Create in Color or Gold | MyDigibouquet",
  description:
    "Start a free custom digital flower bouquet in Color or Gold Monochrome mode on MyDigibouquet. Pick 6 to 11 blooms, greenery, envelope card, and share anywhere.",
  path: "/create",
  keywords: [
    "digital bouquet maker",
    "custom virtual bouquet builder",
    "make your own online bouquet free",
    "gold monochrome digital bouquet",
  ],
});

export default function CreateModePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: "Choose Your Digital Bouquet Studio",
          description:
            "Select Color Edition or Gold Monochrome Edition in the free MyDigibouquet studio.",
          path: "/create",
        })}
      />
      <JsonLd
        data={webAppJsonLd(
          "MyDigibouquet Digital Bouquet Maker",
          "Interactive studio for creating custom virtual flower bouquets in color or gold monochrome.",
          "/create"
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Create Bouquet", path: "/create" },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Create Bouquet", path: "/create" },
        ]}
      />

      <div className="text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
          MYDIGIBOUQUET STUDIO
        </p>
        <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
          Choose Your Digital Bouquet Studio
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#4a3629]/80 sm:text-base">
          Select between vibrant full-color botanical illustrations or minimalist
          gold-monochrome ink. Both studios walk you through choosing 6 to 11
          blooms, greenery, wrapping paper, envelope stationery, music, photos,
          and instant link sharing—completely free.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {/* Color Studio */}
        <article className="surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#467444]">
              <Palette className="h-4 w-4" aria-hidden="true" />
              Botanical Color Edition
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17]">
              Create in Color
            </h2>
            <p className="mt-2 text-sm text-[#4a3629]/80">
              Full-color illustrated roses, peonies, tulips, sunflowers, and
              orchids layered with Sage, Olive, Eucalyptus, or Baby&apos;s Breath
              greenery. Ideal for birthdays, romance, thank-you cards, and daily
              check-ins.
            </p>
            <div className="mt-6 flex justify-center rounded-2xl bg-[#f6f3ec] p-6">
              <Image
                src="/hero/hero-share-bouquet.webp"
                alt="Full-color digital bouquet with roses, ranunculus, and bow"
                width={260}
                height={260}
                className="h-52 w-52 object-contain"
                priority
              />
            </div>
          </div>
          <Link
            href="/create/color/flowers"
            className="mt-6 btn-pill btn-pill-roomy btn-pill-primary w-full"
          >
            Create in Color
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>

        {/* Gold Studio */}
        <article className="surface-card flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#c8a96e]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Monochrome Gold Edition
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17]">
              Create in Gold
            </h2>
            <p className="mt-2 text-sm text-[#4a3629]/80">
              Minimalist golden-line botanical illustrations crafted for
              milestone anniversaries, formal gratitude notes, quiet apologies,
              and editorial keepsakes.
            </p>
            <div className="mt-6 flex justify-center rounded-2xl bg-[#f6f3ec] p-6">
              <div className="relative flex h-52 w-52 items-center justify-center">
                <Image
                  src="/mono/bush/bush-06.webp"
                  alt="Gold monochrome foliage base illustration"
                  width={200}
                  height={200}
                  className="h-48 w-48 object-contain"
                />
                <Image
                  src="/mono/flowers/rose-gold.webp"
                  alt="Gold monochrome rose stem illustration"
                  width={95}
                  height={95}
                  className="absolute top-5 h-24 w-24 object-contain"
                />
              </div>
            </div>
          </div>
          <Link
            href="/create/gold/flowers"
            className="mt-6 btn-pill btn-pill-roomy btn-pill-primary-gold w-full"
          >
            Create in Gold
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>
      </div>

      {/* Helpful Studio Guidance */}
      <section className="surface-card mt-10 rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
          Need inspiration before you pick stems?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
          Explore traditional flower symbolism in our{" "}
          <Link href="/flowers" className="font-medium text-[#467444] underline">
            Flower Meanings Guide
          </Link>
          , load a ready-made mood pairing from the{" "}
          <Link href="/gallery" className="font-medium text-[#467444] underline">
            Curated Digibouquet Gallery
          </Link>
          , or switch to our{" "}
          <Link
            href="/virtual-cake/create/cake"
            className="font-medium text-[#467444] underline"
          >
            3D Virtual Birthday Cake Studio
          </Link>{" "}
          for interactive candle wishes.
        </p>
      </section>
    </div>
  );
}
