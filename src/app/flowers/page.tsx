import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { FLOWERS } from "@/data/bouquet-data";
import { articleJsonLd, buildMetadata, SITE_URL } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Flower Meanings & Symbolism Guide | Digital Bouquet",
  description:
    "Discover the floriography and symbolism behind all 12 blooms in Digital Bouquet—roses, peonies, tulips, anemones, carnations, lilies, sunflowers, orchids, and more.",
  path: "/flowers",
  keywords: [
    "flower meanings for bouquets",
    "floriography guide",
    "symbolism of rose peony tulip anemone",
    "what each flower means",
  ],
  ogType: "article",
});

export default function FlowersGuidePage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Digital Bouquet Flower Meanings",
    url: `${SITE_URL}/flowers`,
    itemListElement: FLOWERS.map((f, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${f.name}: ${f.meaning}`,
    })),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={articleJsonLd({
          headline: "The Language of Flowers in Your Digital Bouquet",
          description:
            "Complete floriography guide to all 12 illustrated flowers available in Digital Bouquet.",
          path: "/flowers",
          image: "/hero/hero-pick-flowers.webp",
        })}
      />
      <JsonLd data={itemListSchema} />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Flower Meanings", path: "/flowers" },
        ]}
      />

      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
          FLORIOGRAPHY GUIDE
        </p>
        <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
          The Language of Flowers in Your Bouquet
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4a3629]/80 sm:text-base">
          Every stem in our studio carries a traditional floral meaning. Use this
          guide to pair blooms intentionally for romance, gratitude, apologies,
          birthdays, or quiet encouragement.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FLOWERS.map((flower) => (
          <article
            key={flower.id}
            className="surface-card flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#f7f4ec] p-4">
                <Image
                  src={flower.colorImage}
                  alt={flower.alt}
                  width={100}
                  height={100}
                  className="h-24 w-24 object-contain"
                />
                <Image
                  src={flower.goldImage}
                  alt={`Gold monochrome ${flower.name} stem`}
                  width={84}
                  height={84}
                  className="h-20 w-20 object-contain opacity-90"
                />
              </div>

              <h2 className="mt-4 font-display text-2xl font-semibold text-[#1f1a17]">
                {flower.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#467444]">
                {flower.meaning}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/80">
                {flower.pairingRole}.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#4a3629]/10 pt-3">
              {flower.occasions.map((occ) => (
                <span
                  key={occ}
                  className="rounded-full bg-[#edede9] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#3a2a1a]"
                >
                  {occ}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/create/color/flowers"
          className="btn-pill btn-pill-roomy btn-pill-primary"
        >
          Pick Your Blooms Now
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
