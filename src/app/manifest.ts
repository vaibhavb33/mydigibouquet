import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MyDigibouquet — Virtual Flower Bouquet Studio",
    short_name: "MyDigibouquet",
    description:
      "Create and share custom virtual flower bouquets, handwritten digital cards, and interactive birthday cakes online at mydigibouquet.com.",
    start_url: "/",
    display: "standalone",
    background_color: "#edede9",
    theme_color: "#467444",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
