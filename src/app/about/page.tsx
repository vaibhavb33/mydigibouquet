import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, SITE_URL } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Digital Bouquet — Mindful Virtual Floral Gifting",
  description:
    "Learn about Digital Bouquet: why we craft sustainable, everlasting virtual flower bouquets, handwritten stationery, and interactive digital celebrations.",
  path: "/about",
  keywords: [
    "about digital bouquet",
    "sustainable virtual floral gifting",
    "how digital bouquet works",
  ],
});

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Digital Bouquet",
    url: `${SITE_URL}/about`,
    description:
      "Mindful virtual floral studio bridging quick text messages and physical gifts.",
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={aboutSchema} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />

      <div className="surface-card rounded-[2rem] p-7 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/brand-logo.svg"
            alt="MyDigibouquet emblem"
            width={72}
            height={72}
            className="h-16 w-16 object-contain"
          />
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
            OUR PHILOSOPHY
          </p>
          <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
            Made for Softer Digital Gestures
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4a3629]/85">
            Digital Bouquet began with a simple observation: most online
            communication moves too fast. Between hurried chat replies and
            expensive international flower delivery, there needed to be a gentle
            middle ground.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
              Intentional Botanical Selection
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/80">
              Instead of overwhelming catalogs, our studio curates 12 timeless
              blooms and four classic foliages so every bouquet looks cohesive,
              balanced, and deeply personal—in both full Color and Gold
              Monochrome.
            </p>
          </div>
          <div className="rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
              Zero-Waste Keepsakes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/80">
              Every virtual arrangement uses zero single-use floral foam, zero
              refrigerated air freight, and never wilts after five days. Your
              recipient can revisit your note whenever they need encouragement.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/create/color/flowers"
            className="btn-pill btn-pill-roomy btn-pill-primary"
          >
            Create a Bouquet
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/gallery"
            className="btn-pill btn-pill-roomy btn-pill-outline"
          >
            Browse Gallery
          </Link>
        </div>
      </div>
    </article>
  );
}
