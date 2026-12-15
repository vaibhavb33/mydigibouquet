import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame, Music, ShieldCheck, Sparkles, Wand2 } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { VIRTUAL_CAKES } from "@/data/bouquet-data";
import {
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
  webAppJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Send a 3D Virtual Birthday Cake Online Free With Candles | MyDigibouquet",
  description:
    "Create an interactive 3D virtual birthday cake online free on MyDigibouquet. Pick 5 flavors, customize Classic or 0–99 Number candles, light candles under the stars, and share.",
  path: "/virtual-cake",
  keywords: [
    "send a virtual birthday cake online free",
    "virtual birthday cake online",
    "virtual birthday cake with name and candles online free",
    "interactive 3D birthday cake",
    "blow out virtual candles online",
  ],
  ogImage: "/cakes/strawberry-cream.png",
});

const CAKE_FAQS = [
  {
    question: "How does the 3D Interactive Virtual Birthday Cake work?",
    answer:
      "Choose from five 3D cake flavors, style Classic (Plain, Spiral, Polka Dot, or Two-Tone) or 0–99 Number candles in 8 colors, drag to rotate the cake, tap Make a Wish to light the candles after a 5-second starry countdown, and send the link with a handwritten card and music.",
  },
  {
    question: "Can I add custom age number candles on the virtual cake?",
    answer:
      "Yes! Step 2 of the Virtual Cake Studio lets you switch between 1–12 Classic Candles and a 2-digit Number Candle keypad (0 through 99) so you can match exact birthday or anniversary milestones.",
  },
  {
    question: "Is sending a virtual birthday cake free on MyDigibouquet?",
    answer:
      "Yes. Designing a 3D virtual cake, adding candles, attaching up to 5 photos, recording a voice note, exporting a PNG keepsake, and sharing via WhatsApp, text, or QR code are completely free without an account.",
  },
  {
    question: "Can the birthday recipient blow out the candles?",
    answer:
      "Yes! Both you and your recipient can rotate the 3D cake, tap the star wand to trigger the starry night wish ceremony, light all candles, and tap Blow out or Wish again anytime.",
  },
  {
    question: "Can I pair a Virtual Birthday Cake with Birthday Flowers?",
    answer:
      "Absolutely. Many senders pair a Bright Birthday Digital Bouquet with a matching 3D Virtual Cake link for long-distance celebrations.",
  },
];

export default function VirtualCakePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={webAppJsonLd(
          "MyDigibouquet 3D Virtual Birthday Cake Studio",
          "Interactive 5-step WebGL 3D studio for designing and sending virtual birthday cakes with classic or number candles, wish animation, and cards.",
          "/virtual-cake"
        )}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Virtual Cake", path: "/virtual-cake" },
        ])}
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
              INTERACTIVE 3D BIRTHDAY STUDIO
            </p>
            <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
              Send a Virtual Birthday Cake Online
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4a3629]/85">
              When you cannot gather around the same table, send a rotatable 3D
              virtual birthday cake complete with Classic or Number age candles,
              a starry-night <strong>Make a Wish</strong> wand countdown,
              instrumental music, photo memories, and an animated envelope card.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/virtual-cake/create/cake"
                className="btn-pill btn-pill-roomy btn-pill-primary"
              >
                Create a 3D Virtual Cake
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/gallery/bright-birthday"
                className="btn-pill btn-pill-roomy btn-pill-outline"
              >
                Pair with Birthday Flowers
              </Link>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-2.5">
                <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#fda10d]" aria-hidden="true" />
                <p className="text-xs text-[#4a3629]/80">
                  <strong>Classic &amp; 0–99 Number candles:</strong> Pick Plain,
                  Spiral, Polka Dot, or Two-Tone in 8 vibrant shades.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Wand2 className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <p className="text-xs text-[#4a3629]/80">
                  <strong>Make a wish ceremony:</strong> 5-second starry-sky
                  countdown lights 3D flames your recipient can blow out.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Music className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <p className="text-xs text-[#4a3629]/80">
                  <strong>Music, photos &amp; voice:</strong> Attach 5 snapshots,
                  YouTube clips, or a personal recorded birthday wish.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <p className="text-xs text-[#4a3629]/80">
                  <strong>Free keepsake sharing:</strong> Copy an unlisted URL,
                  scan a QR code, or add an optional privacy PIN.
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-center rounded-3xl bg-[#f7f4ec] p-6 lg:col-span-5">
            <Image
              src="/cakes/strawberry-cream.png"
              alt="Strawberry Cream 3D virtual birthday cake with candles"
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
            FIVE 3D PATISSERIE FLAVORS
          </p>
          <h2 className="mt-1 font-display text-3xl font-semibold text-[#1f1a17]">
            Choose Your Cake Flavor
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#4a3629]/75">
            Click any cake below to launch Step 1 of the 3D Virtual Cake Studio
            with that flavor pre-selected.
          </p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {VIRTUAL_CAKES.map((cake) => (
            <Link
              key={cake.id}
              href={`/virtual-cake/create/cake?cake=${cake.id}`}
              className="surface-card group flex flex-col items-center rounded-3xl p-5 text-center transition hover:-translate-y-1"
            >
              <div className="flex h-36 w-full items-center justify-center rounded-2xl bg-[#f7f4ec] p-3">
                <Image
                  src={cake.image}
                  alt={`${cake.name} 3D virtual birthday cake`}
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

      {/* Related Birthday Resources */}
      <section className="surface-card mt-12 rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#6d8164]">
              <Sparkles className="h-4 w-4 text-[#c8a96e]" aria-hidden="true" />
              MORE WAYS TO CELEBRATE
            </div>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#1f1a17]">
              Pair cake wishes with flowers or photo memories
            </h2>
            <p className="mt-1 text-sm text-[#4a3629]/80">
              Combine your virtual cake with our{" "}
              <Link
                href="/gallery/bright-birthday"
                className="font-medium text-[#467444] underline"
              >
                Bright Birthday Digital Bouquet
              </Link>{" "}
              or read our{" "}
              <Link
                href="/gift-ideas-online"
                className="font-medium text-[#467444] underline"
              >
                Thoughtful Digital Gift Guide
              </Link>{" "}
              for long-distance birthdays.
            </p>
          </div>
          <Link
            href="/create/color/flowers"
            className="btn-pill btn-pill-compact btn-pill-primary shrink-0"
          >
            Build a Bouquet
          </Link>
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
              <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
