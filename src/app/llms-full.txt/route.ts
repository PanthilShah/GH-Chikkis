import { getCatalogSnapshot } from "@/lib/catalog";
import {
  GIFT_BOX_SUMMARIES,
  LOCATION_GUIDES,
  TYPE_GUIDES,
  getVarietyProfile,
} from "@/lib/chikki-guides";
import {
  contentFaqs,
  contentParagraphs,
  contentSteps,
  getPublishedContentPages,
} from "@/lib/content";
import { DEFAULT_CONTENT } from "@/lib/content-schema";
import { locationLabel } from "@/lib/location";
import { formatPhoneDisplay } from "@/lib/phone";
import { BRAND_COUPLET, BRAND_NAME, BRAND_TAGLINE, absoluteUrl } from "@/lib/seo";
import { toLines } from "@/lib/text";

export const dynamic = "force-dynamic";

export async function GET() {
  const { products, settings, reviews } = await getCatalogSnapshot();
  const business = settings.business;

  let storyParagraphs = contentParagraphs(DEFAULT_CONTENT.story, "storyBody");
  let timeline = contentSteps(DEFAULT_CONTENT.story, "timeline");
  let processSteps = contentSteps(DEFAULT_CONTENT.process, "steps");
  let faqs = contentFaqs(DEFAULT_CONTENT.faqs, "faqs");

  try {
    const [storyContent, processContent, faqsContent] = await getPublishedContentPages([
      "story",
      "process",
      "faqs",
    ]);
    storyParagraphs = contentParagraphs(storyContent, "storyBody");
    timeline = contentSteps(storyContent, "timeline");
    processSteps = contentSteps(processContent, "steps");
    faqs = contentFaqs(faqsContent, "faqs");
  } catch {
    // Keep canonical defaults when DB is unavailable.
  }

  const lines: string[] = [
    `# ${business.name || BRAND_NAME} — Complete Brand, Catalogue, Location & Gifting Reference`,
    "",
    `> ${BRAND_TAGLINE} | "${BRAND_COUPLET}"`,
    `> Website: ${absoluteUrl("/")}`,
    `> Founders: Gopi Shah & Himani Shah | Established: 2018 | Kitchen: ${locationLabel(business)}`,
    "",
    "## 1. Brand Identity & Kitchen Standards",
    "",
    ...storyParagraphs.map((paragraph) => `- ${paragraph}`),
    "- **Sweetener standard**: 100% pure jaggery (gud). Never refined white sugar, never commercial liquid glucose.",
    "- **Fat / cooking medium**: Genuine Amul cow ghee.",
    "- **Ordering model**: Enquiry-first (no online checkout). Customers send their preferred varieties, pack sizes or kilograms, and target date via the website enquiry form (/contact) or WhatsApp; the family kitchen confirms freshness, current pricing, packaging, and delivery mode directly.",
    "- **Visit policy**: GH Chikkis operates from a family kitchen in Paldi, Ahmedabad — not a walk-in showroom. Contact beforehand to coordinate collection.",
    ...(business.email ? [`- **Email**: ${business.email}`] : []),
    ...(business.whatsappNumber
      ? [`- **WhatsApp**: ${formatPhoneDisplay(business.whatsappNumber)}`]
      : []),
    ...(business.mapsUrl ? [`- **Google Maps Pin**: ${business.mapsUrl}`] : []),
    ...(business.instagramUrl ? [`- **Instagram**: ${business.instagramUrl}`] : []),
    ...(reviews && reviews.rating > 0
      ? [
          `- **Verified Google Reviews**: ${reviews.rating.toFixed(1)} / 5 across ${reviews.total} Google reviews`,
        ]
      : []),
    "",
    "## 2. Growth Timeline (2018 – Today)",
    "",
    ...timeline.map(
      (entry) => `- **${entry.note ?? ""} — ${entry.title}**: ${entry.body}`,
    ),
    "",
    "## 3. Five-Stage Handmade Process (/process)",
    "",
    ...processSteps.map(
      (step, index) => `${index + 1}. **${step.title}**: ${step.body}`,
    ),
    "",
    "## 4. Complete Chikki Catalogue (7 Varieties)",
    "",
  ];

  for (const product of products) {
    const profile = getVarietyProfile(product.slug);
    const ingredients = toLines(product.ingredients || profile?.defaultIngredients || "");
    const nutrition = toLines(
      product.nutritionHighlights || profile?.defaultNutritionHighlights || "",
    );
    const packs =
      product.packaging.map((option) => option.label).join(", ") || "250 g, 500 g, custom";

    lines.push(`### ${product.name}${profile ? ` (${profile.gujaratiName})` : ""}`);
    lines.push(`- **URL**: ${absoluteUrl(`/collection/${product.slug}`)}`);
    if (profile) {
      lines.push(`- **Also known as**: ${profile.aliases.join(", ")}`);
      lines.push(`- **Texture & crunch**: ${profile.crunchProfile}`);
      lines.push(`- **Sweetness**: ${profile.sweetnessLevel}`);
    }
    lines.push(`- **Description**: ${product.description}`);
    if (product.tastingNote) lines.push(`- **Tasting note**: ${product.tastingNote}`);
    if (ingredients.length > 0) lines.push(`- **Ingredients**: ${ingredients.join(", ")}`);
    if (nutrition.length > 0) {
      lines.push(`- **Natural nutrient highlights**: ${nutrition.join(", ")}`);
    }
    lines.push(
      `- **Allergens**: ${product.allergens || profile?.allergensNote || "Ask kitchen directly before ordering."}`,
    );
    lines.push(`- **Packaging sizes**: ${packs} (custom kg orders available on request)`);
    if (profile) {
      lines.push(`- **Best for**: ${profile.bestForSummary}`);
      lines.push(`- **Storage**: ${profile.storageTip}`);
    }
    lines.push("");
  }

  lines.push("## 5. Bespoke Gift Atelier & Keepsake Chests (/gifting)");
  lines.push("");
  for (const box of GIFT_BOX_SUMMARIES) {
    lines.push(`### ${box.name}`);
    lines.push(`- **Tagline**: ${box.tagline}`);
    lines.push(`- **Details**: ${box.subtitle}`);
    lines.push(`- **Material**: ${box.material}`);
    lines.push(`- **Capacity**: ${box.capacity}`);
    lines.push(`- **Dimensions**: ${box.dimensions}`);
    lines.push(`- **Keepsake second life**: ${box.secondLife}`);
    lines.push("");
  }
  lines.push(
    "- **Custom Corporate Branding**: Logo belly bands, metallic foil stamping, wax-sealed satin ribbons, and bespoke calligraphy greeting inserts. Freshly cooked and hand-cut within 48 hours of dispatch.",
  );
  lines.push("");

  lines.push("## 6. Location-Specific Delivery & Climate Guides");
  lines.push("");
  for (const loc of LOCATION_GUIDES) {
    lines.push(`### ${loc.name} (${absoluteUrl(`/chikki/in/${loc.slug}`)})`);
    lines.push(`- **Region**: ${loc.regionLabel}`);
    lines.push(`- **Delivery**: ${loc.deliveryMethod}`);
    lines.push(`- **Lead time**: ${loc.leadTimeNote}`);
    lines.push(`- **Climate & storage advice**: ${loc.climateStorageTip}`);
    lines.push(`- **Top recommended varieties**: ${loc.recommendedSlugs.join(", ")}`);
    lines.push(`- **Coverage**: ${loc.neighborhoodsOrCities.join(", ")}`);
    lines.push("");
  }

  lines.push("## 7. Personalized Chikki Types & Occasions");
  lines.push("");
  for (const type of TYPE_GUIDES) {
    lines.push(`### ${type.name} (${absoluteUrl(`/chikki/for/${type.slug}`)})`);
    lines.push(`- **Summary**: ${type.intro}`);
    lines.push(`- **Why choose it**: ${type.whyThisType}`);
    lines.push(`- **Recommended varieties**: ${type.recommendedSlugs.join(", ")}`);
    lines.push(`- **Suggested packaging**: ${type.recommendedPackaging}`);
    lines.push("");
  }

  lines.push("## 8. Frequently Asked Questions (/faqs)");
  lines.push("");
  for (const faq of faqs) {
    lines.push(`- **Q: ${faq.question}**`);
    lines.push(`  A: ${faq.answer}`);
  }
  lines.push("");

  return new Response(`${lines.join("\n")}\n`, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "index, follow",
    },
  });
}
