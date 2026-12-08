import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Thoughtful Digital Gift Ideas Online — The Little Gift Guide",
  description:
    "Discover thoughtful digital gift ideas online for long-distance relationships, last-minute birthdays, quiet apologies, and eco-friendly celebrations—starting with a free Digibouquet.",
  path: "/gift-ideas-online",
  keywords: [
    "thoughtful digital gift ideas online",
    "long distance relationship digital gifts",
    "free last minute online gifts",
    "eco friendly virtual gift ideas",
  ],
  ogType: "article",
});

const GIFT_FAQS = [
  {
    question: "What is the best free thoughtful digital gift for a friend or partner?",
    answer:
      "A custom digital flower bouquet paired with a handwritten letter, shared playlist track, and personal photo memories feels deliberate and deeply personal—and arrives instantly at zero cost.",
  },
  {
    question: "What can I send instantly for a last-minute birthday online?",
    answer:
      "Create a Bright Birthday Digibouquet or design an interactive Virtual Birthday Cake with custom candles and music so your birthday message feels like an experience rather than a hurried text.",
  },
];

export default function GiftIdeasPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={articleJsonLd({
          headline: "The Little Guide to Thoughtful Digital Gifts",
          description:
            "Curated online gift ideas for long-distance love, birthdays, gratitude, and quiet moments.",
          path: "/gift-ideas-online",
          image: "/hero/hero-share-bouquet.webp",
        })}
      />
      <JsonLd data={faqJsonLd(GIFT_FAQS)} />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Gift Ideas Online", path: "/gift-ideas-online" },
        ]}
      />

      <header className="surface-card rounded-[2rem] p-7 sm:p-10">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
          THE LITTLE GIFT GUIDE
        </p>
        <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
          The Little Guide to Thoughtful Digital Gifts
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4a3629]/85">
          Thoughtfulness is rarely measured by shipping weight or rush delivery
          fees. Whether you are navigating long-distance time zones, catching a
          midnight birthday, or reaching out after a hard week, digital gifts can
          feel intimate, tactile, and lasting.
        </p>
      </header>

      <section className="mt-8 space-y-6">
        <div className="surface-card rounded-3xl p-7">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            1. A Hand-Picked Digital Flower Bouquet &amp; Letter
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
            Instead of sending a generic flower emoji, arrange 6 to 11 meaningful
            stems—like roses for romance, carnations for gratitude, or tulips for
            gentle care—and tuck your words inside an animated stationery
            envelope.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/create/color/flowers"
              className="btn-pill btn-pill-compact btn-pill-primary"
            >
              Build a Bouquet
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/flowers"
              className="btn-pill btn-pill-compact btn-pill-outline"
            >
              Read Flower Meanings
            </Link>
          </div>
        </div>

        <div className="surface-card rounded-3xl p-7">
          <div className="grid items-center gap-6 sm:grid-cols-12">
            <div className="sm:col-span-8">
              <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
                2. A Photo Booth Memory Card for Your Partner
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
                Pair up to five favorite camera-roll snapshots or photo booth
                strips with a Soft Romance bouquet and a shared YouTube song so
                your partner receives a miniature digital scrapbook.
              </p>
              <Link
                href="/gallery/photobooth-online-girlfriend"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#467444] hover:underline"
              >
                Explore Photo Booth Template
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex justify-center sm:col-span-4">
              <Image
                src="/frame/photobooth-girl.webp"
                alt="Photo booth digital gift strip"
                width={180}
                height={200}
                className="h-44 w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>

        <div className="surface-card rounded-3xl p-7">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            3. An Interactive Virtual Birthday Cake with Candles
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
            For remote birthdays across countries or busy workdays, send a
            Virtual Cake with age-matched candles they can blow out right in
            their browser alongside a warm birthday wish.
          </p>
          <Link
            href="/virtual-cake"
            className="mt-4 btn-pill btn-pill-compact btn-pill-primary-gold"
          >
            Design a Virtual Cake
          </Link>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
          Gift Guide FAQs
        </h2>
        <div className="mt-4 space-y-3">
          {GIFT_FAQS.map((faq) => (
            <details key={faq.question} className="surface-card rounded-2xl p-5">
              <summary className="cursor-pointer font-display text-xl font-semibold text-[#1f1a17]">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm text-[#4a3629]/85">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
