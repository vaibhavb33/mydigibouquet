import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cake, CheckCircle2, Heart, Mail, Sparkles, Sprout } from "lucide-react";
import { HeroInteractiveStage } from "@/components/HeroInteractiveStage";
import { JsonLd } from "@/components/JsonLd";
import { GALLERY_STYLES } from "@/data/gallery-data";
import {
  buildMetadata,
  faqJsonLd,
  howToJsonLd,
  webAppJsonLd,
} from "@/lib/seo";

export const metadata = buildMetadata({
  title: "MyDigibouquet — Create & Send a Digital Bouquet Online Free",
  description:
    "Create and send a free digital flower bouquet online at MyDigibouquet. Pick 6 to 11 flowers, choose greenery, write a letter with music or photos, and share a link in minutes.",
  path: "/",
  keywords: [
    "digital bouquet",
    "mydigibouquet",
    "virtual flower bouquet maker free",
    "send virtual flowers via link free",
    "digital bouquet with song",
    "send digital flowers online",
    "virtual birthday cake online",
  ],
});

const HOME_FAQS = [
  {
    question: "What is a digital bouquet and how does MyDigibouquet work?",
    answer:
      "A digital bouquet is an interactive online floral arrangement paired with a handwritten-style greeting card, optional music, photos, and a voice note. On MyDigibouquet, you design your bouquet across 5 guided steps and share an unlisted web link that unwraps smoothly in your recipient's browser.",
  },
  {
    question: "Is creating and sharing a Digital Bouquet free?",
    answer:
      "Yes. Picking blooms in Color or Gold mode, arranging greenery, writing a personalized letter, attaching background music, adding up to 5 photos, recording a voice note, designing a 3D Virtual Cake, and generating a shareable URL or QR code are 100% free with no account required.",
  },
  {
    question: "How do I send virtual flowers via WhatsApp, iMessage, or text?",
    answer:
      "After designing your bouquet and finishing the card, click Create Link on Step 5 to copy your unique unlisted MyDigibouquet URL (or save the QR code). Paste the link into any WhatsApp chat, iMessage thread, Instagram DM, or email for instant delivery worldwide.",
  },
  {
    question: "How many flowers can I include in my virtual bouquet?",
    answer:
      "Each bouquet holds 6 to 11 stems across 12 illustrated flower varieties—roses, peonies, tulips, anemones, carnations, lilies, sunflowers, orchids, dahlias, ranunculus, daisies, and zinnias—in either full Color or Gold Monochrome mode with four foliage bases.",
  },
  {
    question: "What is the difference between a digital bouquet and real flowers?",
    answer:
      "Real bouquets are physical but costly, region-locked, and wilt within days. A digital bouquet arrives instantaneously across any border at zero cost, creates zero packaging or floral foam waste, supports embedded photos and voice notes, and remains openable as a lasting keepsake.",
  },
  {
    question: "Can I also send an interactive virtual birthday cake?",
    answer:
      "Yes. MyDigibouquet includes a 5-step 3D Virtual Cake Studio with five flavors, customizable Classic or 0–99 Number candles, a starry-night Make a Wish candle-lighting reveal, music, photos, and an envelope card.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Choose your blooms",
    description:
      "Pick 6 to 11 stems in Color or Gold Monochrome, then pair them with Sage, Olive, Eucalyptus, or Baby's Breath greenery.",
    image: "/how-it-works/bouquet.webp",
    alt: "Step 1: Choosing flowers and foliage for a digital bouquet on MyDigibouquet",
  },
  {
    step: "2",
    title: "Write your letter",
    description:
      "Select paper wrapping and an envelope style, then compose a personal card rendered on lined handwriting stationery.",
    image: "/how-it-works/letter.webp",
    alt: "Step 2: Writing a personalized card on lined stationery",
  },
  {
    step: "3",
    title: "Add photos, voice & song",
    description:
      "Attach up to five photo memories, a browser voice recording, a YouTube clip, or one of six calm instrumental tracks.",
    image: "/how-it-works/photos-voice.webp",
    alt: "Step 3: Adding photo memories and voice notes to your digital flower card",
  },
  {
    step: "4",
    title: "Share anywhere instantly",
    description:
      "Generate an instant unlisted link or QR code—with an optional privacy PIN—ready for WhatsApp, iMessage, or email.",
    image: "/how-it-works/share.webp",
    alt: "Step 4: Generating a shareable MyDigibouquet link and QR code",
  },
];

export default function HomePage() {
  const previewStyles = GALLERY_STYLES.slice(0, 6);

  return (
    <div>
      <JsonLd
        data={webAppJsonLd(
          "MyDigibouquet Digital Bouquet Studio",
          "Free online interactive studio for creating custom virtual flower bouquets, handwritten cards, photo memories, and 3D virtual birthday cakes.",
          "/"
        )}
      />
      <JsonLd data={howToJsonLd()} />
      <JsonLd data={faqJsonLd(HOME_FAQS)} />

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-7 pb-10 sm:px-6 sm:pt-16 sm:pb-14">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              MYDIGIBOUQUET &middot; FREE VIRTUAL FLORISTRY &amp; LETTERS
            </p>
            <h1 className="mt-2.5 font-script text-4xl leading-[1.08] text-[#1f1a17] sm:mt-3 sm:text-6xl">
              Create a Beautiful Digibouquet Online
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4a3629]/85 sm:mt-5 sm:text-lg">
              A softer space between a quick text message and a physical gift.
              Arrange everlasting virtual flowers, choose artisanal greenery and
              wrapping paper, tuck in a handwritten letter with photos or a song,
              and share an instant link anywhere in under three minutes.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="/create/color/flowers"
                className="btn-pill btn-pill-roomy btn-pill-primary w-full sm:w-auto"
              >
                Start creating free
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3.5">
                <Link
                  href="/create/gold/flowers"
                  className="btn-pill btn-pill-roomy btn-pill-primary-gold w-full sm:w-auto"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Gold Bouquet
                </Link>
                <Link
                  href="/virtual-cake/create/cake"
                  className="btn-pill btn-pill-roomy btn-pill-outline w-full sm:w-auto"
                >
                  <Cake className="h-4 w-4" aria-hidden="true" />
                  3D Virtual Cake
                </Link>
              </div>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-[#4a3629]/12 pt-6 text-left">
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d8164]">
                  12 Blooms
                </dt>
                <dd className="mt-1 text-xs text-[#4a3629]/80">
                  Color &amp; Gold stems
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d8164]">
                  Zero Cost
                </dt>
                <dd className="mt-1 text-xs text-[#4a3629]/80">
                  Free, no account needed
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d8164]">
                  Instant Link
                </dt>
                <dd className="mt-1 text-xs text-[#4a3629]/80">
                  WhatsApp, SMS &amp; QR
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <HeroInteractiveStage />
          </div>
        </div>
      </section>

      {/* Digibouquet Gallery Preview */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              CURATED MOODS &amp; OCCASIONS
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              Digibouquet Gallery
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#467444] hover:underline"
          >
            Explore all mood templates
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {previewStyles.map((style) => (
            <Link
              key={style.slug}
              href={`/gallery/${style.slug}`}
              className="surface-card group flex flex-col overflow-hidden rounded-3xl p-5 transition hover:-translate-y-1"
            >
              <div className="flex h-52 items-center justify-center rounded-2xl bg-[#f7f4ec] p-4">
                <Image
                  src={style.image}
                  alt={style.imageAlt}
                  width={220}
                  height={220}
                  className="h-44 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                {style.eyebrow}
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#1f1a17]">
                {style.name}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4a3629]/80 line-clamp-2">
                {style.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="surface-card rounded-[2rem] p-6 sm:p-10">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              FOUR SIMPLE STEPS
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17] sm:text-4xl">
              How to Create and Send Virtual Flowers
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item) => (
              <article
                key={item.step}
                className="flex flex-col items-center rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-5 text-center"
              >
                <div className="flex h-36 w-full items-center justify-center rounded-xl bg-[#f6f3ec] p-3">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={150}
                    height={130}
                    className="h-28 w-auto object-contain"
                  />
                </div>
                <span className="mt-4 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#467444] text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-2.5 font-display text-xl font-semibold text-[#1f1a17]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4a3629]/80">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GEO / Entity Definition + Comparison Strip */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="surface-card rounded-[2rem] p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
                WHAT IS A DIGITAL BOUQUET?
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17]">
                Everlasting flowers paired with a personal envelope
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a3629]/85 sm:text-base">
                A digital bouquet is a bespoke online floral keepsake designed to
                be opened like an animated greeting card. On{" "}
                <strong>MyDigibouquet</strong> (mydigibouquet.com), every link
                bundles your custom stem selection, ribboned wrapping paper,
                handwritten message, optional photo memories, and music into a
                single page that works on every phone and laptop.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[#4a3629]/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                  <span>
                    <strong>Works everywhere:</strong> Send privately via
                    WhatsApp, iMessage, SMS, Telegram, or QR code.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                  <span>
                    <strong>Optional PIN lock:</strong> Protect sensitive love
                    letters or apology notes with a custom passkey.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                  <span>
                    <strong>Downloadable PNG keepsakes:</strong> Export your
                    finished arrangement or 3D birthday cake anytime.
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#4a3629]/12 bg-[#fffcf6]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#f3efe6] text-[#1f1a17]">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Feature</th>
                      <th className="px-4 py-3 font-semibold text-[#467444]">
                        MyDigibouquet
                      </th>
                      <th className="px-4 py-3 font-semibold text-[#4a3629]/70">
                        Shipped Florist
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#4a3629]/10 text-[#4a3629]/85">
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Cost</td>
                      <td className="px-4 py-2.5 text-[#467444] font-semibold">
                        Free (no sign-up)
                      </td>
                      <td className="px-4 py-2.5">$40–$120+ &amp; delivery</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Delivery speed</td>
                      <td className="px-4 py-2.5">Instant worldwide link</td>
                      <td className="px-4 py-2.5">Same-day to 3 days</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Lifespan</td>
                      <td className="px-4 py-2.5">Never wilts or fades</td>
                      <td className="px-4 py-2.5">5–10 days</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium">Media inside</td>
                      <td className="px-4 py-2.5">
                        5 photos, audio, YouTube, voice note
                      </td>
                      <td className="px-4 py-2.5">Small printed slip</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Digital Bouquet & Occasions */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="surface-card rounded-3xl p-7 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              WHY MYDIGIBOUQUET
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17]">
              Made for softer digital gestures.
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#4a3629]/85">
              <li className="flex items-start gap-2.5">
                <Sprout className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <span>
                  <strong>Everlasting &amp; sustainable:</strong> Zero floral
                  foam, plastic cellophane, or refrigerated air miles.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <span>
                  <strong>Built around your words:</strong> Handwritten lined
                  stationery, custom envelopes, and unhurried unwrapping.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Heart className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <span>
                  <strong>Ready in three minutes:</strong> Design and copy your
                  link straight from your phone or desktop.
                </span>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/flowers"
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                Explore Flower Meanings
              </Link>
              <Link
                href="/gift-ideas-online"
                className="btn-pill btn-pill-compact btn-pill-outline"
              >
                Read Gift Guide
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
            <article className="surface-card rounded-3xl p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                ROMANCE &amp; PARTNERS
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1f1a17]">
                Love notes &amp; anniversaries
              </h3>
              <p className="mt-2 text-sm text-[#4a3629]/80">
                Surprise a girlfriend, boyfriend, or spouse with a{" "}
                <Link
                  href="/gallery/soft-romance"
                  className="text-[#467444] underline"
                >
                  Soft Romance bouquet
                </Link>{" "}
                or add snapshots in our{" "}
                <Link
                  href="/gallery/photobooth-online-girlfriend"
                  className="text-[#467444] underline"
                >
                  Photo Booth Love Story
                </Link>
                .
              </p>
            </article>
            <article className="surface-card rounded-3xl p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                ACROSS MILES
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1f1a17]">
                Long-distance closeness
              </h3>
              <p className="mt-2 text-sm text-[#4a3629]/80">
                Bridge time zones effortlessly with our{" "}
                <Link
                  href="/gallery/gentle-miss-you"
                  className="text-[#467444] underline"
                >
                  Miss You virtual flowers
                </Link>{" "}
                or pair music and voice messages across borders.
              </p>
            </article>
            <article className="surface-card rounded-3xl p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                CELEBRATIONS
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1f1a17]">
                Birthdays &amp; milestones
              </h3>
              <p className="mt-2 text-sm text-[#4a3629]/80">
                Send{" "}
                <Link
                  href="/gallery/bright-birthday"
                  className="text-[#467444] underline"
                >
                  Bright Birthday flowers
                </Link>{" "}
                or customize candles in our{" "}
                <Link
                  href="/virtual-cake"
                  className="text-[#467444] underline"
                >
                  3D Virtual Birthday Cake
                </Link>{" "}
                studio.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Studio Routes */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="surface-card flex items-center justify-between gap-4 rounded-3xl p-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                STUDIO FLOW
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#1f1a17]">
                Design your custom bouquet now
              </h2>
              <p className="mt-1 text-sm text-[#4a3629]/80">
                Jump directly into our distraction-free 5-step Color or Gold
                floral composer.
              </p>
            </div>
            <Link
              href="/create"
              className="btn-pill btn-pill-compact btn-pill-primary shrink-0"
            >
              Choose Edition
            </Link>
          </div>

          <div className="surface-card flex items-center justify-between gap-4 rounded-3xl p-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                OUR STORY
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#1f1a17]">
                About MyDigibouquet
              </h2>
              <p className="mt-1 text-sm text-[#4a3629]/80">
                Learn how MyDigibouquet pairs classic floriography with slow
                digital stationery.
              </p>
            </div>
            <Link
              href="/about"
              className="btn-pill btn-pill-compact btn-pill-outline shrink-0"
            >
              About Us
            </Link>
          </div>
        </div>
      </section>

      {/* SEO FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
            COMMON QUESTIONS
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-7 space-y-3">
          {HOME_FAQS.map((faq) => (
            <details
              key={faq.question}
              className="surface-card group rounded-2xl p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-[#1f1a17]">
                <span>{faq.question}</span>
                <span className="font-sans text-sm text-[#467444]">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-[#4a3629]/85">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
