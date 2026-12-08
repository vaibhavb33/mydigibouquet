import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service | Digital Bouquet",
  description:
    "Terms of service governing the creation and sharing of digital flower bouquets, cards, and virtual cakes on Digital Bouquet.",
  path: "/terms",
  keywords: ["digital bouquet terms of service"],
});

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ]}
      />
      <div className="surface-card rounded-3xl p-7 sm:p-10 space-y-5">
        <h1 className="font-display text-4xl font-semibold text-[#1f1a17]">
          Terms of Service
        </h1>
        <p className="text-sm text-[#4a3629]/75">
          Last updated: December 2026 &middot; Contact: support@digitalbouquet.org
        </p>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            1. Using Digital Bouquet
          </h2>
          <p>
            Digital Bouquet provides browser-based tools to compose virtual
            flower bouquets, greeting cards, and interactive virtual birthday
            cakes. You retain responsibility for messages, photos, links, and
            audio recordings included in your shared creations.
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
            error-free, though uninterrupted uptime cannot be guaranteed.
          </p>
        </section>
      </div>
    </article>
  );
}
