import { Suspense } from "react";
import { VirtualCakeStudio } from "@/components/studio/VirtualCakeStudio";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, webAppJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Create a Virtual Birthday Cake — Interactive Candle Studio",
  description:
    "Design a custom virtual birthday cake online: pick from 5 flavors, set 1–12 interactive candles, write a birthday card with music, and share an instant link.",
  path: "/virtual-cake/create",
  keywords: [
    "custom virtual birthday cake maker",
    "design online birthday cake",
    "add candles and message to virtual cake",
  ],
  ogImage: "/cakes/strawberry-cream.png",
});

export default function VirtualCakeCreatePage() {
  return (
    <>
      <JsonLd
        data={webAppJsonLd(
          "Virtual Cake Creator",
          "Design an interactive virtual birthday cake with candles and greeting card.",
          "/virtual-cake/create"
        )}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl px-4 py-16 text-center text-sm text-[#4a3629]/70">
            Loading cake studio...
          </div>
        }
      >
        <VirtualCakeStudio />
      </Suspense>
    </>
  );
}
