import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { GALLERY_STYLES } from "@/data/gallery-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/create", priority: 0.95, changeFrequency: "weekly" },
    { path: "/create/color/flowers", priority: 0.9, changeFrequency: "weekly" },
    { path: "/create/color/greenery", priority: 0.7, changeFrequency: "monthly" },
    { path: "/create/color/bouquet", priority: 0.7, changeFrequency: "monthly" },
    { path: "/create/color/card", priority: 0.7, changeFrequency: "monthly" },
    { path: "/create/color/share", priority: 0.7, changeFrequency: "monthly" },
    { path: "/create/gold/flowers", priority: 0.85, changeFrequency: "weekly" },
    { path: "/create/gold/greenery", priority: 0.65, changeFrequency: "monthly" },
    { path: "/create/gold/bouquet", priority: 0.65, changeFrequency: "monthly" },
    { path: "/create/gold/card", priority: 0.65, changeFrequency: "monthly" },
    { path: "/create/gold/share", priority: 0.65, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.9, changeFrequency: "weekly" },
    { path: "/flowers", priority: 0.85, changeFrequency: "monthly" },
    { path: "/virtual-cake", priority: 0.85, changeFrequency: "weekly" },
    { path: "/virtual-cake/create/cake", priority: 0.85, changeFrequency: "weekly" },
    { path: "/virtual-cake/create/candles", priority: 0.65, changeFrequency: "monthly" },
    { path: "/virtual-cake/create/preview", priority: 0.65, changeFrequency: "monthly" },
    { path: "/virtual-cake/create/card", priority: 0.65, changeFrequency: "monthly" },
    { path: "/virtual-cake/create/share", priority: 0.65, changeFrequency: "monthly" },
    { path: "/gift-ideas-online", priority: 0.85, changeFrequency: "monthly" },
    { path: "/about", priority: 0.6, changeFrequency: "monthly" },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "/refund", priority: 0.3, changeFrequency: "yearly" },
  ];

  const galleryRoutes = GALLERY_STYLES.map((style) => ({
    url: `${SITE_URL}/gallery/${style.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_URL}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...galleryRoutes,
  ];
}
