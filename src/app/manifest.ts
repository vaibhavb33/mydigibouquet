import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Digital Bouquet — Virtual Flower Bouquet Studio",
    short_name: "Digital Bouquet",
    description:
      "Create and share custom virtual flower bouquets, handwritten digital cards, and interactive birthday cakes online.",
    start_url: "/",
    display: "standalone",
    background_color: "#edede9",
    theme_color: "#467444",
    icons: [
      {
        src: "/logo.webp",
        sizes: "192x192",
        type: "image/webp",
      },
    ],
  };
}
