import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GalleryFilterGrid } from "@/components/GalleryFilterGrid";
import { JsonLd } from "@/components/JsonLd";
import { GALLERY_STYLES } from "@/data/gallery-data";
import { buildMetadata, SITE_URL } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Digital Bouquet Gallery — Curated Flower & Letter Styles",
  description:
    "Browse curated digital bouquet ideas for romance, gratitude, apologies, birthdays, encouragement, and photo memories. Customize any template free online.",
  path: "/gallery",
  keywords: [
    "digital bouquet gallery",
    "virtual bouquet ideas",
    "flower combinations by mood",
    "curated digibouquet templates",
  ],
});

export default function GalleryPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Digital Bouquet Gallery",
    description:
      "Curated digital flower bouquet combinations and letter styles for every emotion and occasion.",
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
          Explore ready-to-customize floral pairings designed around the mood of
          your message. Click any template to read the symbolism behind each stem
          or load it directly into the Bouquet Studio.
        </p>
      </div>

      <div className="mt-8">
        <GalleryFilterGrid styles={GALLERY_STYLES} />
      </div>
    </div>
  );
}
