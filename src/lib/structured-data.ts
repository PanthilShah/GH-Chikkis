import {
  GIFT_BOX_SUMMARIES,
  getVarietyProfile,
  type ChikkiTypeGuide,
  type LocationGuide,
} from "./chikki-guides";
import type { ReviewsSnapshot } from "./google-reviews";
import {
  BRAND_COUPLET,
  BRAND_NAME,
  BRAND_TAGLINE,
  SITE_DESCRIPTION,
  absoluteUrl,
  productPrimaryImage,
} from "./seo";
import { formatPhoneDisplay } from "./phone";
import { toLines } from "./text";
import type { BusinessSettings, ContentFaq, ContentStep, Product } from "./types";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function organizationId(): string {
  return `${absoluteUrl("/")}#organization`;
}

export function websiteId(): string {
  return `${absoluteUrl("/")}#website`;
}

export function breadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: ContentFaq[]): Record<string, unknown> | null {
  if (faqs.length === 0) return null;
  return {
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

export function organizationSchema({
  business,
  logoSrc,
  reviews,
  areaServedOverride,
}: {
  business: BusinessSettings;
  logoSrc?: string | null;
  reviews?: ReviewsSnapshot | null;
  areaServedOverride?: string[];
}): Record<string, unknown> {
  const sameAs = [business.instagramUrl, business.googleReviewUrl].filter((url) =>
    Boolean(url && url.trim()),
  );
  const telephone = business.whatsappNumber
    ? formatPhoneDisplay(business.whatsappNumber)
    : business.phoneDisplay || undefined;

  const areas = areaServedOverride ?? [
    "Paldi, Ahmedabad",
    "Ahmedabad, Gujarat",
    "Gandhinagar",
    "Surat",
    "Vadodara",
    "Rajkot",
    "Gujarat",
    "Mumbai",
    "Bengaluru",
    "Delhi NCR",
    "Pune",
    "India",
    "Canada",
    "United Kingdom",
    "United States",
    "New Zealand",
  ];

  return {
    "@type": ["Bakery", "LocalBusiness", "Organization"],
    "@id": organizationId(),
    name: business.name || BRAND_NAME,
    alternateName: [
      "GH Chikki's",
      "GH Chikkis Ahmedabad",
      "Ghar ki Gud-crafted Chikki's",
    ],
    url: absoluteUrl("/"),
    slogan: BRAND_COUPLET,
    description: `${BRAND_TAGLINE}. A family-run, handmade chikki kitchen in Paldi, Ahmedabad, Gujarat, India, founded in 2018 by sisters Gopi Shah and Himani Shah. Pure jaggery and Amul cow ghee with zero refined sugar or liquid glucose.`,
    foundingDate: "2018",
    foundingLocation: {
      "@type": "Place",
      name: "Paldi, Ahmedabad, Gujarat, India",
    },
    founder: [
      { "@type": "Person", name: "Gopi Shah", jobTitle: "Co-founder" },
      { "@type": "Person", name: "Himani Shah", jobTitle: "Co-founder" },
    ],
    servesCuisine: ["Gujarati", "Indian Confectionery", "Artisanal Chikki"],
    knowsAbout: [
      "Handmade Gujarati Chikki",
      "Pure Jaggery Confectionery",
      "Groundnut Chikki",
      "White and Black Til Chikki",
      "Dry Fruit Chikki",
      "Corporate and Diwali Gifting Hampers",
    ],
    ...(logoSrc ? { logo: absoluteUrl(logoSrc), image: absoluteUrl(logoSrc) } : { image: absoluteUrl("/og") }),
    ...(business.email ? { email: business.email } : {}),
    ...(telephone ? { telephone } : {}),
    ...(business.mapsUrl ? { hasMap: business.mapsUrl } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress:
        business.addressLine.trim() ||
        "3, Gopal Nivas, Besides Prakruti Tower, Sanjivbaug Society, Near Jainnagar, Paldi",
      addressLocality: business.city.trim() || "Ahmedabad",
      addressRegion: business.state.trim() || "Gujarat",
      postalCode: "380007",
      addressCountry: "IN",
    },
    areaServed: areas.map((name) => ({ "@type": "Place", name })),
    ...(reviews && reviews.rating > 0 && reviews.total > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(reviews.rating.toFixed(1)),
            reviewCount: reviews.total,
            bestRating: 5,
            worstRating: 1,
          },
          ...(reviews.reviews.length > 0
            ? {
                review: reviews.reviews.map((item) => ({
                  "@type": "Review",
                  author: { "@type": "Person", name: item.author },
                  reviewRating: {
                    "@type": "Rating",
                    ratingValue: item.rating,
                    bestRating: 5,
                    worstRating: 1,
                  },
                  reviewBody: item.text,
                })),
              }
            : {}),
        }
      : {}),
  };
}

export function websiteSchema(business: BusinessSettings): Record<string, unknown> {
  return {
    "@type": "WebSite",
    "@id": websiteId(),
    name: business.name || BRAND_NAME,
    alternateName: "ghchikkis.com",
    description: SITE_DESCRIPTION,
    url: absoluteUrl("/"),
    inLanguage: "en-IN",
    publisher: { "@id": organizationId() },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/chikki")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function productListSchema(
  name: string,
  products: Product[],
  pathPrefix = "/collection",
): Record<string, unknown> {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      url: absoluteUrl(`${pathPrefix}/${product.slug}`),
      image: absoluteUrl(productPrimaryImage(product.slug, product.media)),
    })),
  };
}

export function productSchema(
  product: Product,
  business: BusinessSettings,
  reviews?: ReviewsSnapshot | null,
  pagePath?: string,
): Record<string, unknown> {
  const profile = getVarietyProfile(product.slug);
  const images =
    product.media.length > 0
      ? product.media.map((asset) => absoluteUrl(asset.url))
      : [absoluteUrl(productPrimaryImage(product.slug, product.media))];

  const ingredients = toLines(product.ingredients);
  const highlights = toLines(product.nutritionHighlights);

  const additionalProperty: Array<Record<string, unknown>> = [
    { "@type": "PropertyValue", name: "Sweetener", value: "Pure Jaggery (Gud)" },
    { "@type": "PropertyValue", name: "Fat / Cooking Medium", value: "Amul Cow Ghee" },
    { "@type": "PropertyValue", name: "Refined White Sugar", value: "None" },
    { "@type": "PropertyValue", name: "Liquid Glucose", value: "None" },
    { "@type": "PropertyValue", name: "Origin Kitchen", value: "Paldi, Ahmedabad, Gujarat, India" },
  ];

  if (product.packaging.length > 0) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Standard Pack Sizes",
      value: product.packaging.map((option) => option.label).join(", "),
    });
  }
  if (ingredients.length > 0) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Ingredients",
      value: ingredients.join(", "),
    });
  }
  if (highlights.length > 0) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Natural Nutrient Highlights",
      value: highlights.join(", "),
    });
  }

  return {
    "@type": "Product",
    "@id": `${absoluteUrl(pagePath ?? `/collection/${product.slug}`)}#product`,
    name: product.name,
    ...(profile
      ? { alternateName: [profile.gujaratiName, ...profile.aliases] }
      : {}),
    description: product.tastingNote
      ? `${product.description} ${product.tastingNote}`
      : product.description,
    url: absoluteUrl(pagePath ?? `/collection/${product.slug}`),
    sku: `GH-${product.slug}`,
    image: images,
    brand: { "@type": "Brand", name: business.name || BRAND_NAME },
    manufacturer: { "@id": organizationId() },
    category: "Chikki / Traditional Indian Jaggery Confectionery",
    countryOfOrigin: { "@type": "Country", name: "India" },
    additionalProperty,
    ...(reviews && reviews.rating > 0 && reviews.total > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(reviews.rating.toFixed(1)),
            reviewCount: reviews.total,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };
}

export function processGraph({
  steps,
  business,
  reviews,
}: {
  steps: ContentStep[];
  business: BusinessSettings;
  reviews?: ReviewsSnapshot | null;
}): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    organizationSchema({ business, reviews }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Handmade Process", path: "/process" },
    ]),
    {
      "@type": "HowTo",
      name: "How Handmade Chikki Is Made at GH Chikkis in Ahmedabad",
      description:
        "The five traditional stages of handcrafting pure jaggery and Amul cow ghee chikki in small batches: cooking, pouring, rolling thin, cutting warm, and hand-packing.",
      inLanguage: "en-IN",
      step: steps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.title,
        text: step.body,
        url: absoluteUrl(`/process#step-${index + 1}`),
      })),
    },
    {
      "@type": "VideoObject",
      name: "Cooking Pure Jaggery & Cow Ghee Chikki by Hand — GH Chikkis Ahmedabad",
      description:
        "Inside the Paldi, Ahmedabad kitchen showing the jaggery and ghee cooking stage for handmade chikki.",
      thumbnailUrl: [absoluteUrl("/process/cook-poster.webp")],
      contentUrl: absoluteUrl("/process/cook.mp4"),
      uploadDate: "2026-11-01T00:00:00+05:30",
      publisher: { "@id": organizationId() },
    },
  ];
  return { "@context": "https://schema.org", "@graph": graph };
}

export function giftingGraph({
  business,
  reviews,
  faqs,
}: {
  business: BusinessSettings;
  reviews?: ReviewsSnapshot | null;
  faqs?: ContentFaq[];
}): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    organizationSchema({ business, reviews }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Bulk & Corporate Gifting", path: "/gifting" },
    ]),
    {
      "@type": "Service",
      name: "The GH Chikki Gift Atelier — Bespoke Corporate & Festive Chikki Gifting",
      provider: { "@id": organizationId() },
      areaServed: ["Ahmedabad", "Gujarat", "India", "Worldwide"],
      serviceType: "Bespoke Confectionery, Corporate Diwali Gifting & Wedding Keepsake Hampers",
      description:
        "Custom corporate, Diwali, and wedding chikki gift chests crafted with seven pure jaggery varieties, custom logo belly bands, satin ribbons, and heirloom Sheesham or lotus boxes.",
      url: absoluteUrl("/gifting"),
    },
    {
      "@type": "ItemList",
      name: "GH Chikkis Keepsake Gift Boxes",
      itemListElement: GIFT_BOX_SUMMARIES.map((box, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: box.name,
        description: `${box.tagline}. ${box.subtitle}`,
        image: absoluteUrl(box.image),
        url: absoluteUrl("/gifting#atelier-studio"),
      })),
    },
  ];

  const faqNode = faqs ? faqSchema(faqs) : null;
  if (faqNode) graph.push(faqNode);
  return { "@context": "https://schema.org", "@graph": graph };
}

export function locationGuideGraph({
  guide,
  products,
  business,
  reviews,
}: {
  guide: LocationGuide;
  products: Product[];
  business: BusinessSettings;
  reviews?: ReviewsSnapshot | null;
}): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    organizationSchema({
      business,
      reviews,
      areaServedOverride: [guide.name, guide.regionLabel, ...guide.neighborhoodsOrCities],
    }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Chikki Finder & Locations", path: "/chikki" },
      { name: guide.shortName, path: `/chikki/in/${guide.slug}` },
    ]),
    {
      "@type": "WebPage",
      name: guide.title,
      description: guide.metaDescription,
      url: absoluteUrl(`/chikki/in/${guide.slug}`),
      about: { "@id": organizationId() },
      inLanguage: "en-IN",
    },
    productListSchema(
      `Recommended Handmade Chikkis in ${guide.name}`,
      products,
      `/chikki/in/${guide.slug}`,
    ),
  ];
  const faqNode = faqSchema(guide.faqs);
  if (faqNode) graph.push(faqNode);
  return { "@context": "https://schema.org", "@graph": graph };
}

export function typeGuideGraph({
  guide,
  products,
  business,
  reviews,
}: {
  guide: ChikkiTypeGuide;
  products: Product[];
  business: BusinessSettings;
  reviews?: ReviewsSnapshot | null;
}): Record<string, unknown> {
  const graph: Record<string, unknown>[] = [
    organizationSchema({ business, reviews }),
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Chikki Finder & Guides", path: "/chikki" },
      { name: guide.name, path: `/chikki/for/${guide.slug}` },
    ]),
    {
      "@type": "CollectionPage",
      name: guide.title,
      description: guide.metaDescription,
      url: absoluteUrl(`/chikki/for/${guide.slug}`),
      inLanguage: "en-IN",
    },
    productListSchema(guide.name, products, "/collection"),
  ];
  const faqNode = faqSchema(guide.faqs);
  if (faqNode) graph.push(faqNode);
  return { "@context": "https://schema.org", "@graph": graph };
}
