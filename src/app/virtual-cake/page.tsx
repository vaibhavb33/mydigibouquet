import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Music, Share2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { VIRTUAL_CAKES } from "@/data/bouquet-data";
import { buildMetadata, faqJsonLd, webAppJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Virtual Birthday Cake Online — Interactive Cake & Card Studio",
  description:
    "Send an interactive virtual birthday cake online for free. Choose from five cakes—Strawberry Cream, Midnight Cocoa, Matcha, Honey Gold, and Romance Rose—add candles and share.",
  path: "/virtual-cake",
  keywords: [
    "virtual birthday cake online",
    "send digital cake with candles",
    "interactive birthday cake link",
    "blow out virtual candles",
  ],
  ogImage: "/cakes/strawberry-cream.png",
});

const CAKE_FAQS = [
  {
    question: "How does the interactive Virtual Birthday Cake work?",
    answer:
      "Pick one of five handcrafted cake styles, choose how many flickering candles to place on top, preview the cake, write a greeting card with music, and generate an instant shareable link where your recipient can blow out the candles.",
  },
  {
    question: "Can I pair a Virtual Cake with a Digital Bouquet?",
    answer:
      "Yes! Many senders celebrate birthdays by pairing a Bright Birthday Digital Bouquet with a matching Virtual Cake link.",
  },
];

export default function VirtualCakePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={webAppJsonLd(
          "Virtual Birthday Cake Studio",
          "Interactive 5-step studio for designing and sending virtual birthday cakes with candles and greeting cards.",
          "/virtual-cake"
        )}
      />
      <JsonLd data={faqJsonLd(CAKE_FAQS)} />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Virtual Cake", path: "/virtual-cake" },
        ]}
      />

      <section className="surface-card rounded-[2rem] p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              INTERACTIVE BIRTHDAY CELEBRATION
            </p>
            <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
              Send a Virtual Birthday Cake Online
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4a3629]/85">
              When you cannot share a table in person, send a custom virtual
              cake complete with flickering candles, interactive blow-out magic,
              instrumental music, and a handwritten birthday card.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/virtual-cake/create"
                className="btn-pill btn-pill-roomy btn-pill-primary"
              >
                Create a Virtual Cake
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/gallery/bright-birthday"
                className="btn-pill btn-pill-roomy btn-pill-outline"
              >
                Pair with Birthday Flowers
              </Link>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#fda10d]" aria-hidden="true" />
                <p className="text-xs text-[#4a3629]/80">
                  <strong>Interactive candles:</strong> Light 1–12 candles they
                  can blow out online.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Music className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <p className="text-xs text-[#4a3629]/80">
                  <strong>Built-in soundtrack:</strong> Pair your wish with soft
                  ambient melodies.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Share2 className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <p className="text-xs text-[#4a3629]/80">
                  <strong>Instant delivery:</strong> Share via URL or QR code in
                  seconds.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center rounded-3xl bg-[#f7f4ec] p-6 lg:col-span-5">
            <Image
              src="/cakes/strawberry-cream.png"
              alt="Strawberry Cream virtual birthday cake"
              width={320}
              height={280}
              className="h-64 w-auto object-contain drop-shadow-md"
              priority
            />
          </div>
        </div>
      </section>

      <section className="mt-12">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
            FIVE PATISSERIE STYLES
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[#1f1a17]">
            Choose Your Cake Flavor
          </h2>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {VIRTUAL_CAKES.map((cake) => (
            <Link
              key={cake.id}
              href={`/virtual-cake/create?cake=${cake.id}`}
              className="surface-card group flex flex-col items-center rounded-3xl p-5 text-center transition hover:-translate-y-1"
            >
              <div className="flex h-36 w-full items-center justify-center rounded-2xl bg-[#f7f4ec] p-3">
                <Image
                  src={cake.image}
                  alt={cake.name}
                  width={150}
                  height={130}
                  className="h-28 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#1f1a17]">
                {cake.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#4a3629]/75">
                {cake.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-center font-display text-2xl font-semibold text-[#1f1a17]">
          Virtual Cake FAQs
        </h2>
        <div className="mt-4 space-y-3">
          {CAKE_FAQS.map((faq) => (
            <details key={faq.question} className="surface-card rounded-2xl p-5">
              <summary className="cursor-pointer font-display text-xl font-semibold text-[#1f1a17]">
                {faq.question}
              </summary>
              <p className="mt-2 text-sm text-[#4a3629]/85">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
