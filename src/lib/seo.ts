import type { Metadata } from "next";

export const SITE_NAME = "MyDigibouquet";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://mydigibouquet.com";

export interface SeoMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/hero/hero-share-bouquet.webp",
  ogType = "website",
  noIndex = false,
}: SeoMetadataInput): Metadata {
  const canonicalUrl = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const imageUrl = ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage}`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: ogType,
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    alternateName: "MyDigibouquet — Digital Bouquet",
    url: SITE_URL,
    logo: `${SITE_URL}/brand-logo.svg`,
    email: "support@mydigibouquet.com",
    description:
      "Create and share custom digital flower bouquets, handwritten greeting cards, photo memories, and interactive virtual birthday cakes online.",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "Digibouquet",
    url: SITE_URL,
  };
}

export function webAppJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: `${SITE_URL}${path}`,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  image,
}: {
  headline: string;
  description: string;
  path: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
    url: `${SITE_URL}${path}`,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/brand-logo.svg`,
      },
    },
  };
}

export function howToJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Create and Send a Digital Bouquet Online",
    description:
      "Design a custom virtual flower bouquet with greenery, paper wrap, handwritten letter, music, and shareable link in four simple steps.",
    totalTime: "PT3M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Pick your flowers and greenery",
        text: "Select 6 to 11 illustrated blooms such as roses, peonies, tulips, or sunflowers and pair them with Sage, Olive, Eucalyptus, or Baby's Breath foliage.",
        url: `${SITE_URL}/create/color/flowers`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Shape your bouquet arrangement",
        text: "Shuffle petal layering and try different foliage bases until the silhouette feels balanced.",
        url: `${SITE_URL}/create/color/bouquet`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Choose wrap, envelope, and write your card",
        text: "Select paper wrap and envelope styling, write your personal letter, and optionally add photos, YouTube video, or instrumental music.",
        url: `${SITE_URL}/create/color/card`,
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Share your Digibouquet link or QR code",
        text: "Generate an instant shareable link, download a QR code, or export a keepsake preview to send anywhere.",
        url: `${SITE_URL}/create/color/share`,
      },
    ],
  };
}
