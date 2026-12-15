import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service | MyDigibouquet (mydigibouquet.com)",
  description:
    "Terms of service governing the creation and sharing of digital flower bouquets, handwritten cards, and 3D virtual birthday cakes on MyDigibouquet.",
  path: "/terms",
  keywords: ["mydigibouquet terms of service", "digital bouquet terms"],
});

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: "Terms of Service | MyDigibouquet",
          description:
            "Terms of service for MyDigibouquet at mydigibouquet.com.",
          path: "/terms",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ]}
      />
      <div className="surface-card space-y-5 rounded-3xl p-7 sm:p-10">
        <h1 className="font-display text-4xl font-semibold text-[#1f1a17]">
          Terms of Service
        </h1>
        <p className="text-sm text-[#4a3629]/75">
          Last updated: December 2026 &middot; Contact:{" "}
          <a href="mailto:okayys07@gmail.com" className="text-[#467444] underline">
            okayys07@gmail.com
          </a>
        </p>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            1. Using MyDigibouquet
          </h2>
          <p>
            MyDigibouquet (mydigibouquet.com) provides free browser-based tools to
            compose virtual flower bouquets, handwritten stationery cards, and
            interactive 3D virtual birthday cakes. You retain responsibility for
            messages, photos, YouTube links, and audio recordings included in
            your shared creations.
          </p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            2. Acceptable Content
          </h2>
          <p>
            Do not upload unlawful, abusive, harassing, or infringing media.
            Shared links are meant for personal gifting and thoughtful
            correspondence.
          </p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            3. Availability
          </h2>
          <p>
            We strive to keep all studio features and shared links reliable and
            accessible, though uninterrupted uptime cannot be guaranteed.
          </p>
        </section>
      </div>
    </article>
  );
}
