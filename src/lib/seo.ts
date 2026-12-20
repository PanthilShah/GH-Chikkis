import type { Metadata } from "next";
import { env } from "./env";

export const BRAND_NAME = "GH Chikkis";
export const BRAND_TAGLINE = "Ghar ki Gud-crafted Chikki's";
/** The Gujarati couplet the Owner asks for wherever the brand needs a desi touch. */
export const BRAND_COUPLET = "Gud ki mithaas, Ghee ki richness.";
export const CANONICAL_DOMAIN = "www.ghchikkis.com";
export const SITE_TITLE = `${BRAND_NAME} — Handmade chikki from Ahmedabad`;
export const SITE_DESCRIPTION =
  "Two sisters, one family kitchen in Ahmedabad. Seven chikki varieties made by hand, with prices and packaging confirmed directly.";

export const GEO_META = {
  "geo.region": "IN-GJ",
  "geo.placename": "Paldi, Ahmedabad, Gujarat, India",
} as const;

export const ALTERNATE_FEED_TYPES = {
  "text/markdown": [{ url: "/llms.txt", title: "GH Chikkis LLMs.txt AI Guide" }],
  "application/rss+xml": [{ url: "/feed.xml", title: "GH Chikkis Varieties & Guides RSS" }],
  "application/json": [{ url: "/catalogue.json", title: "GH Chikkis Structured JSON Catalogue" }],
  "application/opensearchdescription+xml": [
    { url: "/opensearch.xml", title: "Search GH Chikkis" },
  ],
} as const;

const SHIPPED_PRODUCT_PHOTO_SLUGS = new Set([
  "groundnut-chikki",
  "white-til-chikki",
  "black-til-chikki",
  "dry-fruit-chikki",
  "coconut-chikki",
  "mamra-chikki",
  "daliya-chikki",
]);

export function productFallbackPhoto(slug: string): string | null {
  return SHIPPED_PRODUCT_PHOTO_SLUGS.has(slug) ? `/products/${slug}.jpg` : null;
}

export function productPrimaryImage(
  slug: string,
  media?: Array<{ url: string; alt?: string }> | null,
): string {
  const uploaded = media?.find((item) => Boolean(item.url))?.url;
  if (uploaded) return uploaded;
  return productFallbackPhoto(slug) ?? `/og?variety=${encodeURIComponent(slug)}`;
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${env.appUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetaOptions {
  /** Omit for the home page so the default document title is used. */
  title?: string;
  description: string;
  path: string;
  imageSrc?: string;
  imageAlt?: string;
  keywords?: string[];
  ogType?: "website" | "article";
  robots?: Metadata["robots"];
  other?: Record<string, string>;
}

/**
 * Every public route gets one call so a title, a canonical and a link-preview
 * card can never drift apart from each other.
 */
export function pageMeta({
  title,
  description,
  path,
  imageSrc = "/og",
  imageAlt = `${BRAND_NAME} — handmade chikki from a family kitchen in Ahmedabad`,
  keywords,
  ogType = "website",
  robots,
  other,
}: PageMetaOptions): Metadata {
  const shareTitle = title ? `${title} — ${BRAND_NAME}` : SITE_TITLE;
  const images = [{ url: imageSrc, width: 1200, height: 630, alt: imageAlt }];

  return {
    ...(title ? { title } : {}),
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: path,
      languages: {
        "en-IN": path,
        en: path,
        "x-default": path,
      },
      types: {
        "text/markdown": [...ALTERNATE_FEED_TYPES["text/markdown"]],
        "application/rss+xml": [...ALTERNATE_FEED_TYPES["application/rss+xml"]],
        "application/json": [...ALTERNATE_FEED_TYPES["application/json"]],
        "application/opensearchdescription+xml": [
          ...ALTERNATE_FEED_TYPES["application/opensearchdescription+xml"],
        ],
      },
    },
    ...(robots ? { robots } : {}),
    openGraph: {
      type: ogType,
      url: absoluteUrl(path),
      siteName: BRAND_NAME,
      locale: "en_IN",
      title: shareTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images,
    },
    other: {
      ...GEO_META,
      ...(other ?? {}),
    },
  };
}
