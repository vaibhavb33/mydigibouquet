import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Sparkles } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BouquetCanvas } from "@/components/BouquetCanvas";
import { JsonLd } from "@/components/JsonLd";
import { getFlowerById, getGreeneryById, getWrapById } from "@/data/bouquet-data";
import { GALLERY_STYLES, getGalleryStyleBySlug } from "@/data/gallery-data";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildMetadata,
  faqJsonLd,
} from "@/lib/seo";

export function generateStaticParams() {
  return GALLERY_STYLES.map((style) => ({ slug: style.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const style = getGalleryStyleBySlug(slug);
  if (!style) return {};

  return buildMetadata({
    title: style.metaTitle,
    description: style.metaDescription,
    path: `/gallery/${style.slug}`,
    keywords: [style.primaryKeyword, ...style.secondaryKeywords],
    ogImage: style.image,
    ogType: "article",
  });
}

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const style = getGalleryStyleBySlug(slug);
  if (!style) {
    notFound();
  }

  const greenery = getGreeneryById(style.greeneryId);
  const wrap = getWrapById(style.wrapId);
  const relatedStyles = GALLERY_STYLES.filter(
    (s) => s.slug !== style.slug
  ).slice(0, 3);

  return (
    <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={articleJsonLd({
          headline: style.h1,
          description: style.metaDescription,
          path: `/gallery/${style.slug}`,
          image: style.image,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
          { name: style.name, path: `/gallery/${style.slug}` },
        ])}
      />
      <JsonLd data={faqJsonLd(style.faqs)} />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
          { name: style.name, path: `/gallery/${style.slug}` },
        ]}
      />

      {/* Editorial Hero Card */}
      <div className="surface-card rounded-[2rem] p-6 sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
              {style.eyebrow}
            </p>
            <h1 className="mt-2 font-script text-4xl leading-tight text-[#1f1a17] sm:text-5xl">
              {style.h1}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4a3629]/85">
              {style.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {style.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#4a3629]/15 bg-[#fffcf6] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3a2a1a]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/create/color/flowers?template=${style.slug}`}
                className="btn-pill btn-pill-roomy btn-pill-primary"
              >
                Create This Bouquet
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={`/create/gold/flowers?template=${style.slug}`}
                className="btn-pill btn-pill-roomy btn-pill-primary-gold"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Try in Gold
              </Link>
            </div>
          </div>

          <div className="flex flex-col items-center rounded-3xl bg-[#f7f4ec] p-5 lg:col-span-5">
            {style.slug === "photobooth-online-girlfriend" ? (
              <Image
                src={style.image}
                alt={style.imageAlt}
                width={320}
                height={360}
                className="h-80 w-auto rounded-2xl object-contain"
                priority
              />
            ) : (
              <BouquetCanvas
                mode="color"
                bloomIds={style.bloomIds}
                greeneryId={style.greeneryId}
                wrapId={style.wrapId}
                showWrap
                size="md"
              />
            )}
            <p className="mt-2 text-xs text-[#4a3629]/70">
              Paired with {greenery.name} greenery &amp; {wrap.name} paper wrap
            </p>
          </div>
        </div>
      </div>

      {/* Flower Symbolism & Pairing Breakdown */}
      <section className="mt-10">
        <h2 className="font-display text-3xl font-semibold text-[#1f1a17]">
          Stem &amp; Symbolism Pairing
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {style.flowerRationale.map((item) => {
            const flower = getFlowerById(item.flowerId);
            if (!flower) return null;
            return (
              <div
                key={flower.id}
                className="surface-card flex flex-col items-center rounded-2xl p-5 text-center"
              >
                <Image
                  src={flower.colorImage}
                  alt={flower.alt}
                  width={100}
                  height={100}
                  className="h-24 w-24 object-contain"
                />
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#1f1a17]">
                  {flower.name}
                </h3>
                <p className="mt-1 text-sm text-[#4a3629]/80">{item.reason}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Copy & Sample Letter */}
      <section className="mt-10 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {style.editorialBody.map((block) => (
            <div key={block.heading} className="surface-card rounded-3xl p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
                {block.heading}
              </h2>
              {block.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="mt-3 text-sm leading-relaxed text-[#4a3629]/85 sm:text-base"
                >
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <aside className="lg:col-span-5">
          <div className="surface-card rounded-3xl p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#6d8164]">
              SAMPLE CARD NOTE
            </p>
            <div
              className="mt-3 rounded-2xl border border-[#4a3629]/15 bg-[#fffcf6] p-5"
              style={{
                backgroundImage: "url(/paper/paper.svg)",
                backgroundSize: "cover",
              }}
            >
              <p className="font-handwriting text-2xl font-semibold text-[#3a2a1a]">
                {style.sampleRecipient}
              </p>
              <p className="mt-2 font-handwriting text-lg leading-relaxed text-[#4a3629]">
                {style.sampleMessage}
              </p>
              <p className="mt-4 text-right font-handwriting text-xl font-semibold text-[#467444]">
                — {style.sampleSender}
              </p>
            </div>
            <Link
              href={`/create/color/flowers?template=${style.slug}`}
              className="mt-4 btn-pill btn-pill-roomy btn-pill-primary w-full"
            >
              Customize This Message
            </Link>
          </div>
        </aside>
      </section>

      {/* FAQs */}
      {style.faqs.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {style.faqs.map((faq) => (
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
      )}

      {/* Related Gallery Moods & Helpful Links */}
      <section className="mt-12">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            Related Digibouquet Templates
          </h2>
          <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#467444]">
            <Link href="/flowers" className="underline underline-offset-4">
              Flower Meanings
            </Link>
            <Link href="/virtual-cake" className="underline underline-offset-4">
              3D Virtual Cake
            </Link>
            <Link
              href="/gift-ideas-online"
              className="underline underline-offset-4"
            >
              Gift Guide
            </Link>
          </div>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {relatedStyles.map((rel) => (
            <Link
              key={rel.slug}
              href={`/gallery/${rel.slug}`}
              className="surface-card rounded-2xl p-4 transition hover:-translate-y-0.5"
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#6d8164]">
                {rel.eyebrow}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#1f1a17]">
                {rel.name}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs text-[#4a3629]/80">
                {rel.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
