import type { MetadataRoute } from "next";
import { getCatalogSnapshot } from "@/lib/catalog";
import { GIFT_BOX_SUMMARIES, LOCATION_GUIDES, TYPE_GUIDES } from "@/lib/chikki-guides";
import { env } from "@/lib/env";
import { absoluteUrl, productPrimaryImage } from "@/lib/seo";
import type { ContentPageKey } from "@/lib/types";

/**
 * Escape characters that are invalid inside XML text nodes / attribute values.
 * Next.js's MetadataRoute.Sitemap serialises video.title etc. verbatim without
 * entity-encoding, so we must pre-escape any string we place there.
 */
function xmlEscape(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Return a sitemap-safe absolute URL: no query strings that contain bare `&`
 * characters (XML parsers reject them).  OG fallback paths like /og?variety=foo
 * are single-param and safe; this guard handles any future multi-param URLs.
 */
function safeAbsoluteUrl(path: string): string {
  const url = absoluteUrl(path);
  // Replace bare & that aren't already &amp; in query strings
  return url.replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, "&amp;");
}

export const dynamic = "force-dynamic";

const PUBLIC_PAGES: {
  path: string;
  page?: ContentPageKey;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  images?: string[];
}[] = [
  {
    path: "/",
    page: "home",
    priority: 1,
    changeFrequency: "weekly",
    images: ["/products/groundnut-chikki.jpg", "/products/dry-fruit-chikki.jpg"],
  },
  {
    path: "/chikki",
    priority: 0.95,
    changeFrequency: "weekly",
    images: ["/products/groundnut-chikki.jpg", "/products/white-til-chikki.jpg"],
  },
  {
    path: "/collection",
    page: "collection",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    path: "/gifting",
    page: "gifting",
    priority: 0.85,
    changeFrequency: "monthly",
    images: GIFT_BOX_SUMMARIES.map((box) => box.image),
  },
  { path: "/contact", page: "contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/our-story", page: "story", priority: 0.75, changeFrequency: "monthly" },
  {
    path: "/process",
    page: "process",
    priority: 0.7,
    changeFrequency: "monthly",
    images: ["/process/cook-poster.webp"],
  },
  { path: "/faqs", page: "faqs", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy", page: "privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", page: "terms", priority: 0.3, changeFrequency: "yearly" },
];

const MATRIX_LOCATION_SLUGS = ["ahmedabad", "gujarat", "india"] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products, publishedDates } = await getCatalogSnapshot();
  const fallback = new Date();

  const pages: MetadataRoute.Sitemap = PUBLIC_PAGES.map((item) => ({
    url: `${env.appUrl}${item.path}`,
    lastModified: (item.page ? publishedDates[item.page] : undefined) ?? fallback,
    changeFrequency: item.changeFrequency,
    priority: item.priority,
    ...(item.images && item.images.length > 0
      ? { images: item.images.map((src) => safeAbsoluteUrl(src)) }
      : {}),
    ...(item.path === "/process"
      ? {
          videos: [
            {
              // xmlEscape: Next.js does NOT entity-encode video title/description
              // before writing them into the XML output — bare & breaks XML parsers.
              title: xmlEscape(
                "Cooking Pure Jaggery & Cow Ghee Chikki by Hand \u2014 GH Chikkis Ahmedabad",
              ),
              thumbnail_loc: safeAbsoluteUrl("/process/cook-poster.webp"),
              description: xmlEscape(
                "Cooking jaggery and Amul cow ghee by hand in the Paldi, Ahmedabad kitchen of GH Chikkis.",
              ),
              content_loc: safeAbsoluteUrl("/process/cook.mp4"),
            },
          ],
        }
      : {}),
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${env.appUrl}/collection/${product.slug}`,
    lastModified: new Date(product.updatedAt),
    changeFrequency: "monthly",
    priority: 0.85,
    images:
      product.media.length > 0
        ? product.media.map((asset) => safeAbsoluteUrl(asset.url))
        : [safeAbsoluteUrl(productPrimaryImage(product.slug, product.media))],
  }));

  const locationPages: MetadataRoute.Sitemap = LOCATION_GUIDES.map((loc) => ({
    url: `${env.appUrl}/chikki/in/${loc.slug}`,
    lastModified: fallback,
    changeFrequency: "monthly",
    priority: loc.scope === "ahmedabad" || loc.slug === "gujarat" || loc.slug === "india" ? 0.85 : 0.75,
    images: loc.recommendedSlugs
      .slice(0, 2)
      .map((slug) => safeAbsoluteUrl(productPrimaryImage(slug))),
  }));

  const typePages: MetadataRoute.Sitemap = TYPE_GUIDES.map((type) => ({
    url: `${env.appUrl}/chikki/for/${type.slug}`,
    lastModified: fallback,
    changeFrequency: "monthly",
    priority: 0.8,
    images: type.recommendedSlugs
      .slice(0, 2)
      .map((slug) => safeAbsoluteUrl(productPrimaryImage(slug))),
  }));

  const matrixPages: MetadataRoute.Sitemap = MATRIX_LOCATION_SLUGS.flatMap((locSlug) =>
    products.map((product) => ({
      url: `${env.appUrl}/chikki/in/${locSlug}/${product.slug}`,
      lastModified: new Date(product.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: [safeAbsoluteUrl(productPrimaryImage(product.slug, product.media))],
    })),
  );

  return [...pages, ...productPages, ...locationPages, ...typePages, ...matrixPages];
}
