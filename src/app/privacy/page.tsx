import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | MyDigibouquet (mydigibouquet.com)",
  description:
    "How MyDigibouquet (mydigibouquet.com) protects your draft selections, custom greeting notes, optional SHA-256 PINs, photos, and unlisted share links.",
  path: "/privacy",
  keywords: ["mydigibouquet privacy policy", "digital bouquet privacy"],
});

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: "Privacy Policy | MyDigibouquet",
          description:
            "How MyDigibouquet protects draft studio selections, optional PINs, media uploads, and unlisted share links.",
          path: "/privacy",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
      />
      <div className="surface-card space-y-5 rounded-3xl p-7 sm:p-10">
        <h1 className="font-display text-4xl font-semibold text-[#1f1a17]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#4a3629]/75">
          Last updated: December 2026 &middot; Contact:{" "}
          <a href="mailto:okayys07@gmail.com" className="text-[#467444] underline">
            okayys07@gmail.com
          </a>
        </p>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            1. Draft &amp; Share Data
          </h2>
          <p>
            Draft selections in the MyDigibouquet Bouquet and 3D Virtual Cake
            studios are stored locally in your browser session until you
            explicitly click Create Link. Only the arrangement, card text,
            candle setup, and optional media you publish are packaged for your
            unique share URL.
          </p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            2. Search Indexing &amp; PIN Protection
          </h2>
          <p>
            All private recipient URLs (<code>/share/...</code>) emit{" "}
            <code>noindex, nofollow</code> directives and are excluded in{" "}
            <code>robots.txt</code> so personal letters never appear in public
            search results. Optional privacy PIN codes are processed using
            one-way SHA-256 hashing.
          </p>
        </section>
      </div>
    </article>
  );
}
