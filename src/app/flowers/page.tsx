import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { FLOWERS, GREENERY_OPTIONS } from "@/data/bouquet-data";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
  SITE_URL,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Flower Meanings & Symbolism Guide (Floriography) | MyDigibouquet",
  description:
    "Explore the flower meanings behind all 12 blooms and 4 foliages in MyDigibouquet—roses, peonies, tulips, anemones, carnations, lilies, sunflowers, orchids, and greenery.",
  path: "/flowers",
  keywords: [
    "flower meanings for bouquets",
    "virtual flower bouquet meaning",
    "floriography guide",
    "symbolism of rose peony tulip anemone",
    "greenery meaning in bouquets",
  ],
  ogType: "article",
});

const FLOWER_FAQS = [
  {
    question: "Which flowers mean 'I love you' or romance in a digital bouquet?",
    answer:
      "Roses symbolize timeless devotion, ranunculus communicates magnetic charm, peonies carry affectionate good fortune, and orchids add rare admiration—making them ideal for romantic and anniversary digital bouquets.",
  },
  {
    question: "What flowers should I send to say thank you or I'm sorry?",
    answer:
      "For gratitude, pair carnations (enduring care) and dahlias (dignity). For sincere apologies, combine gentle tulips, honest anemones, and serene white lilies.",
  },
  {
    question: "How does greenery change the meaning of a bouquet?",
    answer:
      "Sage signals quiet thoughtfulness, Olive carries traditional peace, Eucalyptus adds soothing renewal, and Baby's Breath brings airy tenderness.",
  },
];

export default function FlowersGuidePage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "MyDigibouquet Flower Meanings & Floriography",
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
          headline: "The Language of Flowers in Your Bouquet",
          description:
            "Complete floriography guide to all 12 illustrated flowers and 4 greenery bases available in MyDigibouquet.",
          path: "/flowers",
          image: "/hero/hero-pick-flowers.webp",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Flower Meanings", path: "/flowers" },
        ])}
      />
      <JsonLd data={itemListSchema} />
      <JsonLd data={faqJsonLd(FLOWER_FAQS)} />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Flower Meanings", path: "/flowers" },
        ]}
      />

      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
          MYDIGIBOUQUET FLORIOGRAPHY GUIDE
        </p>
        <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
          The Language of Flowers in Your Bouquet
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4a3629]/80 sm:text-base">
          Every bloom and foliage stem in the MyDigibouquet studio carries a
          traditional floriography meaning. Use this guide to pick stems with
          intention—in Color or Gold Monochrome—for romance, gratitude,
          apologies, birthdays, or encouragement.
        </p>
      </div>

      {/* Quick Pairing Table */}
      <section className="surface-card mt-8 overflow-hidden rounded-3xl p-4 sm:p-7">
        <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
          Quick Guide: Best Flowers by Occasion
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-[11px] sm:text-sm">
            <thead className="border-b border-[#4a3629]/12 text-[#6d8164]">
              <tr>
                <th className="py-2 pr-2 font-bold uppercase tracking-[0.08em] sm:pr-4 sm:tracking-[0.14em]">
                  Occasion
                </th>
                <th className="py-2 pr-2 font-bold uppercase tracking-[0.08em] sm:pr-4 sm:tracking-[0.14em]">
                  Recommended Stems
                </th>
                <th className="py-2 font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em]">
                  Style
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4a3629]/10 text-[#4a3629]/85">
              <tr>
                <td className="py-2.5 pr-2 font-semibold sm:pr-4">Romance &amp; Anniversaries</td>
                <td className="py-2.5 pr-2 sm:pr-4">Rose, Ranunculus, Lily, Peony</td>
                <td className="py-2.5 whitespace-nowrap">
                  <Link href="/gallery/soft-romance" className="font-medium text-[#467444] underline">
                    Soft Romance
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 font-semibold sm:pr-4">Birthdays &amp; Milestones</td>
                <td className="py-2.5 pr-2 sm:pr-4">Sunflower, Peony, Zinnia, Daisy</td>
                <td className="py-2.5 whitespace-nowrap">
                  <Link href="/gallery/bright-birthday" className="font-medium text-[#467444] underline">
                    Bright Birthday
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 font-semibold sm:pr-4">Thank You &amp; Mother&apos;s Day</td>
                <td className="py-2.5 pr-2 sm:pr-4">Carnation, Anemone, Dahlia, Lily</td>
                <td className="py-2.5 whitespace-nowrap">
                  <Link href="/gallery/warm-gratitude" className="font-medium text-[#467444] underline">
                    Warm Gratitude
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="py-2.5 pr-2 font-semibold sm:pr-4">Sincere Apologies</td>
                <td className="py-2.5 pr-2 sm:pr-4">Tulip, Anemone, White Lily</td>
                <td className="py-2.5 whitespace-nowrap">
                  <Link href="/gallery/quiet-apology" className="font-medium text-[#467444] underline">
                    Quiet Apology
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 12 Illustrated Blooms */}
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
                  alt={`Gold monochrome ${flower.name} flower illustration`}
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

      {/* 4 Greenery Foliages */}
      <section className="mt-12">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
            STEP 2 FOLIAGE BASES
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[#1f1a17]">
            Greenery &amp; Foliage Symbolism
          </h2>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GREENERY_OPTIONS.map((g) => (
            <article key={g.id} className="surface-card rounded-3xl p-5 text-center">
              <div className="flex h-32 items-center justify-center rounded-2xl bg-[#f7f4ec] p-3">
                <Image
                  src={g.colorImage}
                  alt={`${g.name} greenery foliage base for digital bouquets`}
                  width={120}
                  height={120}
                  className="h-28 w-auto object-contain"
                />
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#1f1a17]">
                {g.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4a3629]/80">
                {g.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-center font-display text-2xl font-semibold text-[#1f1a17]">
          Floriography FAQs
        </h2>
        <div className="mt-4 space-y-3">
          {FLOWER_FAQS.map((faq) => (
            <details key={faq.question} className="surface-card rounded-2xl p-5">
              <summary className="cursor-pointer font-display text-xl font-semibold text-[#1f1a17]">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap justify-center gap-3 text-center">
        <Link
          href="/create/color/flowers"
          className="btn-pill btn-pill-roomy btn-pill-primary"
        >
          Pick Your Blooms Now
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/gallery"
          className="btn-pill btn-pill-roomy btn-pill-outline"
        >
          Browse Ready Templates
        </Link>
      </div>
    </div>
  );
}
