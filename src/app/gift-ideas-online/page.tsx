import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Thoughtful Digital Gift Ideas Online — Free Virtual Gifts | MyDigibouquet",
  description:
    "Discover thoughtful digital gift ideas online for long-distance relationships, birthdays, anniversaries, Valentine's Day, Mother's Day, and apologies on MyDigibouquet.",
  path: "/gift-ideas-online",
  keywords: [
    "thoughtful digital gift ideas online",
    "digital gifts for long distance girlfriend",
    "digital gifts for long distance boyfriend",
    "free last minute online gifts",
    "eco friendly virtual gifts",
    "what is a digital gift",
  ],
  ogType: "article",
});

const GIFT_FAQS = [
  {
    question: "What is the best free thoughtful digital gift for a friend or partner?",
    answer:
      "A custom digital flower bouquet paired with a handwritten letter, shared YouTube song, and personal photo memories feels deliberate and deeply personal—and arrives instantly on WhatsApp, iMessage, or email at zero cost.",
  },
  {
    question: "What can I send instantly for a last-minute birthday online?",
    answer:
      "Create a Bright Birthday Digibouquet or design an interactive 3D Virtual Birthday Cake with 0–99 age Number Candles, Make a Wish starry countdown, and background music so your greeting feels like a celebration rather than a hurried text.",
  },
  {
    question: "How do digital gifts work for long-distance relationships across countries?",
    answer:
      "Every MyDigibouquet and Virtual Cake generates an unlisted URL and QR code with zero shipping cost, customs delay, or courier cutoffs—so partners in different cities or time zones open the reveal simultaneously.",
  },
  {
    question: "Can I add photos and music to a free online gift?",
    answer:
      "Yes. Step 4 of both the Bouquet Studio and the 3D Virtual Cake Studio lets you upload up to 5 photos, choose 6 instrumental soundtracks, attach a YouTube video clip, or record a voice note directly in your browser.",
  },
];

export default function GiftIdeasPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={articleJsonLd({
          headline: "The Little Guide to Thoughtful Digital Gifts",
          description:
            "Curated free online gift ideas for long-distance love, birthdays, anniversaries, gratitude, and quiet moments on MyDigibouquet.",
          path: "/gift-ideas-online",
          image: "/hero/hero-share-bouquet.webp",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gift Ideas Online", path: "/gift-ideas-online" },
        ])}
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
          MYDIGIBOUQUET GIFTING GUIDE
        </p>
        <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
          The Little Guide to Thoughtful Digital Gifts
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4a3629]/85">
          Thoughtfulness is rarely measured by shipping weight or rush delivery
          fees. Whether you are navigating long-distance time zones, catching a
          midnight birthday, thanking someone who helped you out, or saying sorry
          after a hard conversation, digital keepsakes feel intimate, tactile, and
          lasting.
        </p>
      </header>

      <section className="mt-8 space-y-6">
        <div className="surface-card rounded-3xl p-7">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            1. A Hand-Picked Digital Flower Bouquet &amp; Letter
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
            Instead of sending a single flower emoji, arrange 6 to 11 meaningful
            stems—like roses for devotion, carnations for gratitude, sunflowers
            for birthdays, or tulips for gentle apologies—and tuck your words
            inside an animated stationery envelope ready to paste into WhatsApp,
            iMessage, or email.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/create/color/flowers"
              className="btn-pill btn-pill-compact btn-pill-primary"
            >
              Build a Bouquet Free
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
                2. A Photo Booth Memory Card for Your Girlfriend or Partner
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
                Pair up to five favorite camera-roll snapshots or photo booth
                strips with a Soft Romance bouquet, a personal voice note, and a
                shared YouTube song so your girlfriend, boyfriend, or spouse
                receives a miniature digital scrapbook.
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
                alt="Photo booth digital gift strip inside MyDigibouquet memory card"
                width={180}
                height={200}
                className="h-44 w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>

        <div className="surface-card rounded-3xl p-7">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            3. An Interactive 3D Virtual Birthday Cake with Candles
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
            For remote birthdays across countries or busy workdays, send a
            rotatable 3D Virtual Cake with 0–99 age Number Candles or patterned
            Classic Candles, a starry-night <em>Make a Wish</em> lighting
            ceremony, and music inside an animated birthday card.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/virtual-cake/create/cake"
              className="btn-pill btn-pill-compact btn-pill-primary-gold"
            >
              Design a 3D Virtual Cake
            </Link>
            <Link
              href="/gallery/bright-birthday"
              className="btn-pill btn-pill-compact btn-pill-outline"
            >
              Birthday Bouquet Idea
            </Link>
          </div>
        </div>

        {/* Occasion Playbook */}
        <div className="surface-card rounded-3xl p-7">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            4. Digital Gift Ideas by Occasion &amp; Relationship
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-4">
              <h3 className="font-display text-xl font-semibold text-[#1f1a17]">
                Long-Distance Girlfriend or Boyfriend
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4a3629]/80">
                Use{" "}
                <Link href="/gallery/gentle-miss-you" className="text-[#467444] underline">
                  Gentle Miss You
                </Link>{" "}
                with a recorded voice note so they hear your voice alongside the
                blooms across time zones.
              </p>
            </div>
            <div className="rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-4">
              <h3 className="font-display text-xl font-semibold text-[#1f1a17]">
                Anniversaries &amp; Valentine&apos;s Day
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4a3629]/80">
                Try{" "}
                <Link href="/gallery/soft-romance" className="text-[#467444] underline">
                  Soft Romance
                </Link>{" "}
                in Blush wrap or switch to the{" "}
                <Link href="/create/gold/flowers" className="text-[#467444] underline">
                  Gold Monochrome Edition
                </Link>{" "}
                for timeless milestone notes.
              </p>
            </div>
            <div className="rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-4">
              <h3 className="font-display text-xl font-semibold text-[#1f1a17]">
                Mother&apos;s Day, Mentors &amp; Thank You
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4a3629]/80">
                Load{" "}
                <Link href="/gallery/warm-gratitude" className="text-[#467444] underline">
                  Warm Gratitude
                </Link>{" "}
                featuring carnations and olive greenery—zero cut-stem waste.
              </p>
            </div>
            <div className="rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-4">
              <h3 className="font-display text-xl font-semibold text-[#1f1a17]">
                Sincere Apologies &amp; Encouragement
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4a3629]/80">
                Send{" "}
                <Link href="/gallery/quiet-apology" className="text-[#467444] underline">
                  Quiet Apology
                </Link>{" "}
                with an optional PIN or{" "}
                <Link
                  href="/gallery/tender-encouragement"
                  className="text-[#467444] underline"
                >
                  Tender Encouragement
                </Link>{" "}
                for a friend having a tough week.
              </p>
            </div>
          </div>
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
              <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}
