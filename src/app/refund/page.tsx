import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pricing & Refund Policy | MyDigibouquet (mydigibouquet.com)",
  description:
    "MyDigibouquet pricing and refund policy—custom Color and Gold digital bouquets, 3D virtual birthday cakes, cards, music, and link sharing are free.",
  path: "/refund",
  keywords: ["mydigibouquet refund policy", "is mydigibouquet free"],
});

export default function RefundPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd
        data={webPageJsonLd({
          name: "Pricing & Refund Policy | MyDigibouquet",
          description:
            "MyDigibouquet pricing and refund information for mydigibouquet.com.",
          path: "/refund",
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Refund Policy", path: "/refund" },
        ])}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Refund Policy", path: "/refund" },
        ]}
      />
      <div className="surface-card space-y-5 rounded-3xl p-7 sm:p-10">
        <h1 className="font-display text-4xl font-semibold text-[#1f1a17]">
          Pricing &amp; Refund Policy
        </h1>
        <p className="text-sm text-[#4a3629]/75">
          Last updated: December 2026 &middot; Contact:{" "}
          <a href="mailto:okayys07@gmail.com" className="text-[#467444] underline">
            okayys07@gmail.com
          </a>
        </p>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            Free Bouquet &amp; 3D Cake Studio
          </h2>
          <p>
            Creating Color and Gold digital bouquets, designing 3D Virtual Cakes
            with Classic or Number candles, writing handwritten cards, choosing
            music, attaching photos or voice notes, and generating shareable
            URLs or QR codes on MyDigibouquet are provided free of charge.
          </p>
        </section>
        <section className="space-y-2 text-sm leading-relaxed text-[#4a3629]/85">
          <h2 className="font-display text-2xl font-semibold text-[#1f1a17]">
            Need Assistance?
          </h2>
          <p>
            For any billing, credit, or technical question regarding
            MyDigibouquet, please contact{" "}
            <a
              href="mailto:okayys07@gmail.com"
              className="text-[#467444] underline"
            >
              okayys07@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
