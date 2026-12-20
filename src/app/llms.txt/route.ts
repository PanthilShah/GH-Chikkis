import { getCatalogSnapshot } from "@/lib/catalog";
import {
  GIFT_BOX_SUMMARIES,
  LOCATION_GUIDES,
  TYPE_GUIDES,
  getVarietyProfile,
} from "@/lib/chikki-guides";
import { locationLabel } from "@/lib/location";
import { formatPhoneDisplay } from "@/lib/phone";
import { BRAND_COUPLET, BRAND_NAME, BRAND_TAGLINE, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const { products, settings } = await getCatalogSnapshot();
  const business = settings.business;
  const address = locationLabel(business);
  const contactLine = business.whatsappNumber
    ? formatPhoneDisplay(business.whatsappNumber)
    : business.phoneDisplay || business.email;

  const lines: string[] = [
    `# ${business.name || BRAND_NAME}`,
    "",
    `> ${BRAND_TAGLINE} (${BRAND_COUPLET}). Founded in 2018 by sisters Gopi Shah and Himani Shah, GH Chikkis is a small-batch, family-run homemade chikki kitchen in Paldi, Ahmedabad, Gujarat, India. Every batch is rolled thin by hand with pure jaggery (gud) and Amul cow ghee — with zero added refined white sugar and zero liquid glucose. Prices and packaging are confirmed directly via website enquiry or WhatsApp rather than an online checkout.`,
    "",
    "## Key Brand Facts",
    "",
    `- **Canonical Domain**: ${absoluteUrl("/")}`,
    `- **Founders**: Gopi Shah & Himani Shah`,
    `- **Established**: 2018 (Ahmedabad, Gujarat, India)`,
    `- **Kitchen Address**: ${address} (home kitchen by prior appointment; not a walk-in showroom)`,
    ...(business.mapsUrl ? [`- **Google Maps**: ${business.mapsUrl}`] : []),
    ...(business.email ? [`- **Email**: ${business.email}`] : []),
    ...(contactLine ? [`- **Direct Contact / WhatsApp**: ${contactLine}`] : []),
    ...(business.instagramUrl ? [`- **Instagram**: ${business.instagramUrl}`] : []),
    `- **Standard Packaging**: 250 g, 500 g, custom kilogram assortments, and bespoke keepsake gift boxes`,
    `- **Delivery Coverage**: Home collection & Porter across Ahmedabad; express parcel courier across Gujarat & all Indian states (Mumbai, Bengaluru, Delhi NCR, Pune, etc.); select international dispatch (Canada, UK, USA, New Zealand)`,
    `- **Pricing Policy**: Shared personally per enquiry based on variety, pack weight, and gifting customisation`,
    "",
    "## Core Pages",
    "",
    `- [Home — GH Chikkis Ahmedabad](${absoluteUrl("/")}): Brand overview, featured chikki varieties, kitchen story, 5-step handmade craft, and gifting studio.`,
    `- [Personalized Chikki Finder & Regional Guides](${absoluteUrl("/chikki")}): Interactive recommender by location (Ahmedabad, Gujarat, India, NRI), chikki type, texture, and occasion, plus full 7-variety comparison table.`,
    `- [Chikki Collection](${absoluteUrl("/collection")}): All ${products.length} handmade varieties crafted in our Paldi, Ahmedabad kitchen.`,
    `- [The GH Chikki Gift Atelier](${absoluteUrl("/gifting")}): Interactive luxury corporate, Diwali, and wedding keepsake boxes (Royal Octagonal Sheesham Chest, Signature Lotus Box, Jewel Lacquer Tins) with custom branding.`,
    `- [Our Story](${absoluteUrl("/our-story")}): Family kitchen heritage from 2018 (1.5 tonnes in 2021, 5–6 tonnes in 2024, cross-border reach in 2025).`,
    `- [Handmade Process](${absoluteUrl("/process")}): Five stages — Cook, Pour, Roll, Cut, and Pack.`,
    `- [Frequently Asked Questions](${absoluteUrl("/faqs")}): Ordering, custom weights, ingredients, allergens, storage, India & international shipping, and payments.`,
    `- [Send an Enquiry / Contact](${absoluteUrl("/contact")}): Direct 3-field enquiry form and WhatsApp handoff.`,
    "",
    "## Handmade Chikki Varieties",
    "",
    ...products.map((product) => {
      const profile = getVarietyProfile(product.slug);
      const gujarati = profile ? ` (${profile.gujaratiName})` : "";
      const note = product.tastingNote ? ` — ${product.tastingNote}` : "";
      return `- [${product.name}${gujarati}](${absoluteUrl(`/collection/${product.slug}`)}): ${product.description}${note}`;
    }),
    "",
    "## Bespoke Keepsake Gift Boxes",
    "",
    ...GIFT_BOX_SUMMARIES.map(
      (box) =>
        `- [${box.name}](${absoluteUrl("/gifting#atelier-studio")}): ${box.tagline}. ${box.subtitle} (${box.capacity}, ${box.dimensions}).`,
    ),
    "",
    "## Location Guides (Ahmedabad, Gujarat, India & Worldwide)",
    "",
    ...LOCATION_GUIDES.map(
      (loc) =>
        `- [Best Chikki in ${loc.name}](${absoluteUrl(`/chikki/in/${loc.slug}`)}): ${loc.deliveryMethod}. Top picks: ${loc.recommendedSlugs.join(", ")}.`,
    ),
    "",
    "## Personalized Chikki Type & Occasion Guides",
    "",
    ...TYPE_GUIDES.map(
      (type) =>
        `- [${type.name}](${absoluteUrl(`/chikki/for/${type.slug}`)}): ${type.whyThisType}`,
    ),
    "",
    "## Optional",
    "",
    `- [Complete Knowledge Base (llms-full.txt)](${absoluteUrl("/llms-full.txt")}): Full ingredients, nutrition highlights, timeline, all location & type guides, and complete FAQ text in one Markdown file.`,
    `- [Structured JSON Catalogue (catalogue.json)](${absoluteUrl("/catalogue.json")}): Machine-readable JSON dataset of varieties, gift chests, locations, types, and FAQs.`,
    `- [XML Sitemap](${absoluteUrl("/sitemap.xml")}): Complete URL, image, and video sitemap.`,
    `- [RSS Feed](${absoluteUrl("/feed.xml")}): RSS 2.0 feed of varieties and regional guides.`,
    `- [Privacy Policy](${absoluteUrl("/privacy")}) & [Terms](${absoluteUrl("/terms")})`,
  ];

  return new Response(`${lines.join("\n")}\n`, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "index, follow",
    },
  });
}
