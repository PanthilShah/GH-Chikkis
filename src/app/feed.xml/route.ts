import { getCatalogSnapshot } from "@/lib/catalog";
import { LOCATION_GUIDES, TYPE_GUIDES } from "@/lib/chikki-guides";
import {
  BRAND_NAME,
  SITE_DESCRIPTION,
  SITE_TITLE,
  absoluteUrl,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

interface FeedEntry {
  title: string;
  link: string;
  description: string;
  pubDate: string;
  category: string;
}

export async function GET() {
  const { products, publishedDates } = await getCatalogSnapshot();
  const defaultDate = new Date().toUTCString();

  const entries: FeedEntry[] = [
    {
      title: "Personalized Chikki Finder — Ahmedabad, Gujarat & India",
      link: absoluteUrl("/chikki"),
      description:
        "Find your ideal pure-jaggery & Amul cow ghee chikki by city, crunch texture, dietary preference, or festive occasion.",
      pubDate: defaultDate,
      category: "Personalized Guide",
    },
    {
      title: "The GH Chikki Gift Atelier — Bespoke Keepsake Boxes",
      link: absoluteUrl("/gifting"),
      description:
        "Hand-carved Sheesham chests with solid brass lotus diyas, embossed blush lotus boxes, and custom corporate branding.",
      pubDate: (publishedDates.gifting ?? new Date()).toUTCString(),
      category: "Gifting",
    },
    ...products.map((product) => ({
      title: `${product.name} — Handmade in Ahmedabad`,
      link: absoluteUrl(`/collection/${product.slug}`),
      description: product.tastingNote
        ? `${product.description} ${product.tastingNote}`
        : product.description,
      pubDate: new Date(product.updatedAt).toUTCString(),
      category: "Chikki Variety",
    })),
    ...LOCATION_GUIDES.slice(0, 6).map((loc) => ({
      title: loc.title,
      link: absoluteUrl(`/chikki/in/${loc.slug}`),
      description: loc.metaDescription,
      pubDate: defaultDate,
      category: "Location Guide",
    })),
    ...TYPE_GUIDES.slice(0, 5).map((type) => ({
      title: type.title,
      link: absoluteUrl(`/chikki/for/${type.slug}`),
      description: type.metaDescription,
      pubDate: defaultDate,
      category: "Chikki Type Guide",
    })),
  ];

  const itemsXml = entries
    .map(
      (entry) => `    <item>
      <title>${escapeXml(entry.title)}</title>
      <link>${escapeXml(entry.link)}</link>
      <guid isPermaLink="true">${escapeXml(entry.link)}</guid>
      <description>${escapeXml(entry.description)}</description>
      <category>${escapeXml(entry.category)}</category>
      <pubDate>${escapeXml(entry.pubDate)}</pubDate>
    </item>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${escapeXml(absoluteUrl("/"))}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>en-IN</language>
    <copyright>${escapeXml(`© ${new Date().getFullYear()} ${BRAND_NAME}`)}</copyright>
    <lastBuildDate>${escapeXml(defaultDate)}</lastBuildDate>
    <atom:link href="${escapeXml(absoluteUrl("/feed.xml"))}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
