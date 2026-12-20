import { NextResponse } from "next/server";
import { getCatalogSnapshot } from "@/lib/catalog";
import {
  GIFT_BOX_SUMMARIES,
  LOCATION_GUIDES,
  TYPE_GUIDES,
  getVarietyProfile,
} from "@/lib/chikki-guides";
import { contentFaqs, getPublishedContent } from "@/lib/content";
import { DEFAULT_CONTENT } from "@/lib/content-schema";
import { locationLabel } from "@/lib/location";
import {
  BRAND_COUPLET,
  BRAND_NAME,
  BRAND_TAGLINE,
  absoluteUrl,
  productPrimaryImage,
} from "@/lib/seo";
import { toLines } from "@/lib/text";

export const dynamic = "force-dynamic";

export async function GET() {
  const { products, settings, reviews } = await getCatalogSnapshot();
  const business = settings.business;

  let faqs = contentFaqs(DEFAULT_CONTENT.faqs, "faqs");
  try {
    const content = await getPublishedContent("faqs");
    faqs = contentFaqs(content, "faqs");
  } catch {
    // Fallback to default FAQs when DB is offline.
  }

  const payload = {
    schemaVersion: "1.0",
    generatedAt: new Date().toISOString(),
    brand: {
      name: business.name || BRAND_NAME,
      tagline: business.tagline || BRAND_TAGLINE,
      couplet: BRAND_COUPLET,
      established: 2018,
      founders: ["Gopi Shah", "Himani Shah"],
      origin: {
        address: locationLabel(business),
        city: business.city || "Ahmedabad",
        state: business.state || "Gujarat",
        postalCode: "380007",
        country: "India",
        mapsUrl: business.mapsUrl || null,
      },
      contact: {
        website: absoluteUrl("/"),
        enquiryForm: absoluteUrl("/contact#enquiry"),
        email: business.email || null,
        instagram: business.instagramUrl || null,
        googleReviewUrl: business.googleReviewUrl || null,
        pricingPolicy: "Confirmed directly per enquiry; no online checkout.",
      },
      standards: {
        sweetener: "Pure jaggery (gud)",
        cookingMedium: "Amul cow ghee",
        refinedSugar: false,
        liquidGlucose: false,
        preservatives: false,
        handmadeSmallBatch: true,
      },
      ...(reviews && reviews.rating > 0
        ? {
            googleReviews: {
              rating: Number(reviews.rating.toFixed(1)),
              total: reviews.total,
            },
          }
        : {}),
    },
    links: {
      home: absoluteUrl("/"),
      personalizer: absoluteUrl("/chikki"),
      collection: absoluteUrl("/collection"),
      gifting: absoluteUrl("/gifting"),
      ourStory: absoluteUrl("/our-story"),
      process: absoluteUrl("/process"),
      faqs: absoluteUrl("/faqs"),
      contact: absoluteUrl("/contact"),
      llmsTxt: absoluteUrl("/llms.txt"),
      llmsFullTxt: absoluteUrl("/llms-full.txt"),
      sitemapXml: absoluteUrl("/sitemap.xml"),
      rssFeed: absoluteUrl("/feed.xml"),
    },
    varieties: products.map((product) => {
      const profile = getVarietyProfile(product.slug);
      return {
        slug: product.slug,
        name: product.name,
        gujaratiName: profile?.gujaratiName ?? null,
        aliases: profile?.aliases ?? [],
        url: absoluteUrl(`/collection/${product.slug}`),
        image: absoluteUrl(productPrimaryImage(product.slug, product.media)),
        description: product.description,
        tastingNote: product.tastingNote ?? profile?.defaultTastingNote ?? null,
        crunchProfile: profile?.crunchProfile ?? null,
        sweetnessLevel: profile?.sweetnessLevel ?? null,
        nutFreeByRecipe: profile?.nutFree ?? null,
        ingredients: toLines(product.ingredients || profile?.defaultIngredients || ""),
        nutritionHighlights: toLines(
          product.nutritionHighlights || profile?.defaultNutritionHighlights || "",
        ),
        allergens: product.allergens || profile?.allergensNote || null,
        packagingOptions: product.packaging.map((option) => ({
          label: option.label,
          grams: option.grams,
        })),
        bestFor: profile?.bestForSummary ?? null,
        storageTip: profile?.storageTip ?? null,
      };
    }),
    giftBoxes: GIFT_BOX_SUMMARIES.map((box) => ({
      ...box,
      image: absoluteUrl(box.image),
      url: absoluteUrl("/gifting#atelier-studio"),
    })),
    locations: LOCATION_GUIDES.map((loc) => ({
      slug: loc.slug,
      name: loc.name,
      scope: loc.scope,
      regionLabel: loc.regionLabel,
      url: absoluteUrl(`/chikki/in/${loc.slug}`),
      deliveryMethod: loc.deliveryMethod,
      leadTimeNote: loc.leadTimeNote,
      climateStorageTip: loc.climateStorageTip,
      recommendedVarieties: loc.recommendedSlugs,
      coverageAreas: loc.neighborhoodsOrCities,
    })),
    types: TYPE_GUIDES.map((type) => ({
      slug: type.slug,
      name: type.name,
      url: absoluteUrl(`/chikki/for/${type.slug}`),
      whyThisType: type.whyThisType,
      recommendedVarieties: type.recommendedSlugs,
      recommendedPackaging: type.recommendedPackaging,
    })),
    faqs,
  };

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
      "X-Robots-Tag": "index, follow",
    },
  });
}
