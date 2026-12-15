import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About MyDigibouquet — Mindful Virtual Floral Gifting (mydigibouquet.com)",
  description:
    "Learn about MyDigibouquet (mydigibouquet.com): how our free digital bouquet studio and 3D virtual birthday cake experience create zero-waste, instant floral keepsakes.",
  path: "/about",
  keywords: [
    "about mydigibouquet",
    "mydigibouquet",
    "sustainable virtual floral gifting",
    "how digital bouquet works",
  ],
});

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: "About MyDigibouquet",
          description:
            "Mindful virtual floral and digital birthday cake studio bridging quick text messages and physical gifts at mydigibouquet.com.",
          path: "/about",
          type: "AboutPage",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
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
            alt="MyDigibouquet floral emblem logo"
            width={72}
            height={72}
            className="h-16 w-16 object-contain"
          />
          <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#6d8164]">
            OUR PHILOSOPHY &middot; MYDIGIBOUQUET.COM
          </p>
          <h1 className="mt-2 font-script text-4xl text-[#1f1a17] sm:text-5xl">
            Made for Softer Digital Gestures
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4a3629]/85">
            <strong>MyDigibouquet</strong> began with a simple observation: most
            digital communication moves too fast, while physical international
            flower delivery is expensive and ephemeral. We built{" "}
            <span className="font-medium text-[#467444]">mydigibouquet.com</span>{" "}
            to offer an unhurried, creative studio where anyone can send
            meaningful virtual flowers or a 3D birthday cake for free.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
              Intentional Botanical Selection
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/80">
              Our studio curates 12 timeless blooms and four classic foliages
              (Sage, Olive, Eucalyptus, and Baby&apos;s Breath) in both Color
              and Gold Monochrome—paired with lined stationery, 6 envelope styles,
              music, photos, and voice notes.
            </p>
          </div>
          <div className="rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
              Zero-Waste, Private Keepsakes
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/80">
              Every virtual bouquet uses zero floral foam and zero air freight
              while staying openable forever. Shared recipient pages carry{" "}
              <code>noindex, nofollow</code> directives and optional PIN locks
              for private letters.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-[#4a3629]/10 bg-[#fffcf6] p-6">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            What You Can Create Free on MyDigibouquet
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4a3629]/80">
            Design a custom flower arrangement in{" "}
            <Link href="/create/color/flowers" className="text-[#467444] underline">
              Color Studio
            </Link>{" "}
            or{" "}
            <Link href="/create/gold/flowers" className="text-[#467444] underline">
              Gold Monochrome
            </Link>
            , celebrate birthdays in the{" "}
            <Link href="/virtual-cake" className="text-[#467444] underline">
              3D Virtual Cake Studio
            </Link>
            , or learn flower symbolism in our{" "}
            <Link href="/flowers" className="text-[#467444] underline">
              Floriography Guide
            </Link>
            . Questions? Reach us at{" "}
            <a
              href="mailto:support@mydigibouquet.com"
              className="font-medium text-[#467444] underline"
            >
              support@mydigibouquet.com
            </a>
            .
          </p>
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
