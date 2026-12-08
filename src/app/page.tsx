import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cake, Heart, Mail, Sparkles, Sprout } from "lucide-react";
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
  title: "Digital Bouquet — Create & Send Virtual Flower Bouquets Online",
  description:
    "Create a beautiful Digibouquet online for free. Pick 6 to 11 flowers, choose greenery, write a handwritten card, add photos or music, and send an instant shareable link.",
  path: "/",
  keywords: [
    "digital bouquet",
    "create digital bouquet online",
    "virtual flower bouquet maker",
    "send digital flowers free",
    "digibouquet online",
    "virtual love letter with flowers",
  ],
});

const HOME_FAQS = [
  {
    question: "Is creating and sharing a Digital Bouquet free?",
    answer:
      "Yes. You can pick blooms, arrange greenery, write a personalized letter, choose background music, attach photos or a YouTube video, and generate a shareable link or QR code completely free with no account required.",
  },
  {
    question: "How many flowers can I include in my virtual bouquet?",
    answer:
      "Each Digibouquet holds between 6 and 11 blooms across 12 flower varieties—including roses, peonies, tulips, anemones, carnations, sunflowers, lilies, orchids, dahlias, ranunculus, daisies, and zinnias—in either full Color or Gold Monochrome mode.",
  },
  {
    question: "Do digital bouquets expire or wilt?",
    answer:
      "Never. Once you create your bouquet link, your recipient can open the envelope, replay the music, and revisit your handwritten card anytime on mobile or desktop.",
  },
  {
    question: "Can I add a personal message, music, or photos?",
    answer:
      "Yes. Step 4 of the Bouquet Studio lets you pick paper wraps, envelope styles, instrumental soundtracks, up to 5 photo memories, a browser-recorded voice note, or a YouTube link.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Choose your bouquet",
    description:
      "Pick 6 to 11 blooms in Color or Gold, then pair them with Sage, Olive, Eucalyptus, or Baby's Breath greenery.",
    image: "/how-it-works/bouquet.webp",
    alt: "Step 1: Choosing flowers and foliage for a digital bouquet",
  },
  {
    step: "2",
    title: "Write your letter",
    description:
      "Select a paper wrap and envelope, then write a warm, card-sized note rendered in handwriting typography.",
    image: "/how-it-works/letter.webp",
    alt: "Step 2: Writing a personalized card on lined stationery",
  },
  {
    step: "3",
    title: "Add photos and voice",
    description:
      "Attach up to five photo snapshots, a voice recording, a YouTube clip, or one of six instrumental soundtracks.",
    image: "/how-it-works/photos-voice.webp",
    alt: "Step 3: Adding photo memories and voice notes to the card",
  },
  {
    step: "4",
    title: "Share the surprise",
    description:
      "Create an instant URL or QR code—optionally protected by a PIN—to send in any chat or text thread.",
    image: "/how-it-works/share.webp",
    alt: "Step 4: Generating a shareable Digibouquet link and QR code",
  },
];

export default function HomePage() {
  const previewStyles = GALLERY_STYLES.slice(0, 6);

  return (
    <div>
      <JsonLd
        data={webAppJsonLd(
          "Digital Bouquet Studio",
          "Free online interactive studio for creating custom virtual flower bouquets, greeting cards, and virtual birthday cakes.",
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
              THOUGHTFUL VIRTUAL FLORISTRY &amp; LETTERS
            </p>
            <h1 className="mt-2.5 font-script text-4xl leading-[1.08] text-[#1f1a17] sm:mt-3 sm:text-6xl">
              Create a Beautiful Digibouquet Online
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#4a3629]/85 sm:mt-5 sm:text-lg">
              A softer space between a quick text message and a physical gift.
              Arrange everlasting virtual blooms, choose artisanal greenery and
              wrapping paper, write a handwritten letter, and share an instant
              keepsake link across any distance.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="/create/color/flowers"
                className="btn-pill btn-pill-roomy btn-pill-primary w-full sm:w-auto"
              >
                Start creating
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
                  href="/virtual-cake"
                  className="btn-pill btn-pill-roomy btn-pill-outline w-full sm:w-auto"
                >
                  <Cake className="h-4 w-4" aria-hidden="true" />
                  Virtual Cake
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
                  Zero Waste
                </dt>
                <dd className="mt-1 text-xs text-[#4a3629]/80">
                  Never wilts or fades
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6d8164]">
                  Instant Link
                </dt>
                <dd className="mt-1 text-xs text-[#4a3629]/80">
                  URL &amp; QR ready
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
            Explore all templates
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
              How It Works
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

      {/* Why Digital Bouquet & When to Send */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="surface-card rounded-3xl p-7 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              WHY DIGITAL BOUQUET
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#1f1a17]">
              Made for softer digital gestures.
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#4a3629]/85">
              <li className="flex items-start gap-2.5">
                <Sprout className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <span>
                  <strong>Everlasting &amp; sustainable:</strong> No cut-stem
                  waste, plastic cellophane, or missed courier windows.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <span>
                  <strong>Built around your words:</strong> Handwritten
                  stationery, optional voice notes, and a quiet envelope reveal.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Heart className="mt-0.5 h-4 w-4 shrink-0 text-[#467444]" aria-hidden="true" />
                <span>
                  <strong>Ready in three minutes:</strong> No account needed to
                  pick blooms and generate a mobile-friendly link.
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
                EVERYDAY CARE
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1f1a17]">
                For everyday affection
              </h3>
              <p className="mt-2 text-sm text-[#4a3629]/80">
                Brighten an ordinary Tuesday with a few thoughtful stems and a
                short note—no formal occasion required.
              </p>
            </article>
            <article className="surface-card rounded-3xl p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                ACROSS MILES
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1f1a17]">
                For long-distance closeness
              </h3>
              <p className="mt-2 text-sm text-[#4a3629]/80">
                Send across borders and time zones instantaneously with photo
                memories and shared music inside one envelope.
              </p>
            </article>
            <article className="surface-card rounded-3xl p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                CELEBRATIONS
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#1f1a17]">
                For birthdays &amp; milestones
              </h3>
              <p className="mt-2 text-sm text-[#4a3629]/80">
                Pair sunlit sunflowers and peonies with our{" "}
                <Link href="/virtual-cake" className="text-[#467444] underline">
                  Virtual Birthday Cake
                </Link>{" "}
                studio for midnight wishes.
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
                Seasonal bouquet flow
              </h2>
              <p className="mt-1 text-sm text-[#4a3629]/80">
                Jump directly into our distraction-free 5-step bouquet composer.
              </p>
            </div>
            <Link
              href="/create/color/flowers"
              className="btn-pill btn-pill-compact btn-pill-primary shrink-0"
            >
              Open Studio
            </Link>
          </div>

          <div className="surface-card flex items-center justify-between gap-4 rounded-3xl p-6">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
                OUR STORY
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#1f1a17]">
                Editorial bouquet preview
              </h2>
              <p className="mt-1 text-sm text-[#4a3629]/80">
                Learn how Digital Bouquet pairs floriography with slow digital
                stationery.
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
              <summary className="cursor-pointer list-none font-display text-xl font-semibold text-[#1f1a17] flex items-center justify-between gap-4">
                <span>{faq.question}</span>
                <span className="text-sm font-sans text-[#467444]">+</span>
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
