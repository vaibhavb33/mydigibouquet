import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Refund Policy | Digital Bouquet",
  description:
    "Digital Bouquet pricing and refund policy—core bouquet creation, stationery cards, music, and link sharing are free.",
  path: "/refund",
  keywords: ["digital bouquet refund policy"],
});

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Refund Policy", path: "/refund" },
        ]}
      />
      <div className="surface-card rounded-3xl p-7 sm:p-10 space-y-5">
        <h1 className="font-display text-4xl font-semibold text-[#1f1a17]">
          Refund Policy
        </h1>
        <p className="text-sm text-[#4a3629]/75">
          Last updated: December 2026 &middot; Support: support@digitalbouquet.org
        </p>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            Free Core Bouquet &amp; Cake Studio
          </h2>
          <p>
            Creating Color and Gold bouquets, designing Virtual Cakes, adding
            handwritten cards, choosing background music, attaching YouTube
            links, and generating shareable URLs or QR codes are provided free
            of charge.
          </p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            Need Assistance?
          </h2>
          <p>
            For any billing, credit, or technical question regarding Digital
            Bouquet, please contact{" "}
            <a
              href="mailto:support@digitalbouquet.org"
              className="text-[#467444] underline"
            >
              support@digitalbouquet.org
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
