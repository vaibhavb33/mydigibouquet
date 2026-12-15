import type { Metadata } from "next";

export const SITE_NAME = "MyDigibouquet";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://mydigibouquet.com";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export interface SeoMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
  noFollow?: boolean;
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImage = "/hero/hero-share-bouquet.webp",
  ogType = "website",
  noIndex = false,
  noFollow = false,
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
          follow: !noFollow,
          googleBot: { index: false, follow: !noFollow },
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
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: ["MyDigibouquet — Digital Bouquet", "Digibouquet"],
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/brand-logo.svg`,
    },
    email: "support@mydigibouquet.com",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@mydigibouquet.com",
      availableLanguage: ["English"],
    },
    knowsAbout: [
      "Digital flower bouquets",
      "Virtual flowers",
      "Floriography and flower symbolism",
      "Handwritten online greeting cards",
      "Interactive 3D virtual birthday cakes",
    ],
    description:
      "MyDigibouquet (mydigibouquet.com) is a free online creative studio for composing personalized digital flower bouquets, handwritten stationery cards, photo keepsakes, and interactive 3D virtual birthday cakes.",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    alternateName: "MyDigibouquet Studio",
    url: SITE_URL,
    inLanguage: "en-US",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageJsonLd({
  name,
  description,
  path,
  type = "WebPage",
}: {
  name: string;
  description: string;
  path: string;
  type?: "WebPage" | "AboutPage" | "CollectionPage";
}) {
  const url = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    name,
    description,
    url,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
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
    isAccessibleForFree: true,
    provider: { "@id": ORG_ID },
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
    mainEntityOfPage: `${SITE_URL}${path}`,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: SITE_NAME,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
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
      "Design a custom virtual flower bouquet with greenery, paper wrap, handwritten letter, music, and shareable link in four simple steps on MyDigibouquet.",
    totalTime: "PT3M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Pick 6 to 11 flowers and greenery",
        text: "Select 6 to 11 illustrated blooms such as roses, peonies, tulips, lilies, orchids, or sunflowers and pair them with Sage, Olive, Eucalyptus, or Baby's Breath foliage.",
        url: `${SITE_URL}/create/color/flowers`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Arrange your bouquet shape",
        text: "Shuffle petal layering and try different foliage bases in Color or Gold monochrome until the silhouette feels balanced.",
        url: `${SITE_URL}/create/color/bouquet`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Choose paper wrap, envelope, and write your card",
        text: "Select paper wrap and envelope styling, write your personal letter, and optionally attach up to five photos, a voice note, YouTube clip, or instrumental soundtrack.",
        url: `${SITE_URL}/create/color/card`,
      },
      {
        "@type": "HowToStep",
        position: 4,
        name: "Share your MyDigibouquet link or QR code",
        text: "Generate an instant unlisted share link, optional privacy PIN, PNG keepsake, or QR code to send via WhatsApp, iMessage, text, or email.",
        url: `${SITE_URL}/create/color/share`,
      },
    ],
  };
}
