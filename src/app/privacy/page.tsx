import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | Digital Bouquet",
  description:
    "How Digital Bouquet handles your custom bouquet notes, optional PIN protection, photos, and shared gift links.",
  path: "/privacy",
  keywords: ["digital bouquet privacy policy"],
});

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
      />
      <div className="surface-card rounded-3xl p-7 sm:p-10 space-y-5">
        <h1 className="font-display text-4xl font-semibold text-[#1f1a17]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#4a3629]/75">
          Last updated: December 2026 &middot; Contact: support@digitalbouquet.org
        </p>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            1. Draft &amp; Share Data
          </h2>
          <p>
            Draft selections in the Bouquet Studio are stored locally in your
            browser session until you explicitly click Create Link. Only the
            bouquet configuration, card text, and optional media you choose to
            publish are saved for your unique share URL.
          </p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            2. Search Indexing &amp; PIN Protection
          </h2>
          <p>
            All private recipient URLs (`/share/[slug]`) emit `noindex, nofollow`
            robots directives and are excluded in `robots.txt` so personal cards
            do not appear in public search results. Optional PIN codes are
            stored using one-way SHA-256 hashing.
          </p>
        </section>
      </div>
    </article>
  );
}
