import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GalleryFilterGrid } from "@/components/GalleryFilterGrid";
import { JsonLd } from "@/components/JsonLd";
import { GALLERY_STYLES } from "@/data/gallery-data";
import { breadcrumbJsonLd, buildMetadata, SITE_URL } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Digital Bouquet Gallery — Curated Flower & Letter Templates | MyDigibouquet",
  description:
    "Browse curated digital bouquet templates for romance, gratitude, apologies, birthdays, long-distance miss-you notes, and photo memories. Customize free on MyDigibouquet.",
  path: "/gallery",
  keywords: [
    "digital bouquet gallery",
    "virtual bouquet ideas",
    "flower combinations by mood",
    "curated digibouquet templates",
    "digital bouquet templates free",
  ],
});

export default function GalleryPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "MyDigibouquet Gallery",
    description:
      "Curated digital flower bouquet combinations and handwritten letter styles for every emotion and occasion.",
    url: `${SITE_URL}/gallery`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: GALLERY_STYLES.map((style, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: style.name,
        url: `${SITE_URL}/gallery/${style.slug}`,
      })),
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={collectionSchema} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
      />

      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
          CURATED BOUQUET COMBINATIONS
        </p>
        <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
          Curated Digibouquet Gallery
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4a3629]/80 sm:text-base">
          Explore ready-to-customize floral pairings crafted around the mood of
          your letter. Click any mood template to inspect each stem&apos;s
          floriography meaning or open it directly inside the Color or Gold
          Bouquet Studio.
        </p>
      </div>

      <div className="mt-8">
        <GalleryFilterGrid styles={GALLERY_STYLES} />
      </div>

      <section className="surface-card mt-12 rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
          How to use curated templates in MyDigibouquet
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/85">
          Every gallery preset pre-loads balanced flowers, foliage, paper wrap,
          an envelope design, and background music into our 5-step composer—and
          you can swap any stem, switch between Color and Gold Monochrome, or
          upload photos and voice notes before sharing. Need floriography notes?
          Check our{" "}
          <Link href="/flowers" className="font-medium text-[#467444] underline">
            Flower Meanings Guide
          </Link>
          , or pair a birthday bouquet with an interactive{" "}
          <Link
            href="/virtual-cake/create/cake"
            className="font-medium text-[#467444] underline"
          >
            3D Virtual Birthday Cake
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
