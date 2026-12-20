import { describe, expect, it } from "vitest";
import {
  BRAND_COUPLET,
  BRAND_NAME,
  BRAND_TAGLINE,
  GEO_META,
  SITE_DESCRIPTION,
  SITE_TITLE,
  absoluteUrl,
  pageMeta,
  productPrimaryImage,
} from "./seo";
import { env, resolveAppUrl } from "./env";
import { defaultSettings } from "./settings";
import { buildFallbackProducts } from "./chikki-guides";
import {
  organizationSchema,
  productSchema,
  websiteSchema,
} from "./structured-data";

describe("absoluteUrl", () => {
  it("builds a full URL from a site path", () => {
    expect(absoluteUrl("/collection/groundnut-chikki")).toBe(
      `${env.appUrl}/collection/groundnut-chikki`,
    );
    expect(absoluteUrl("privacy")).toBe(`${env.appUrl}/privacy`);
  });

  it("leaves an absolute URL alone", () => {
    expect(absoluteUrl("https://example.com/a")).toBe("https://example.com/a");
  });

  it("never hands Google a relative or trailing-slash origin", () => {
    expect(env.appUrl).toMatch(/^https?:\/\/[^/]+$/);
  });

  it("ignores *.vercel.app in production unless APP_URL is explicitly set", () => {
    expect(
      resolveAppUrl({
        NODE_ENV: "production",
        VERCEL_ENV: "production",
        VERCEL_PROJECT_PRODUCTION_URL: "gh-chikkis.vercel.app",
      }),
    ).toBe("https://www.ghchikkis.com");

    expect(
      resolveAppUrl({
        NODE_ENV: "production",
        VERCEL_ENV: "preview",
        VERCEL_URL: "gh-chikkis-git-feat.vercel.app",
      }),
    ).toBe("https://gh-chikkis-git-feat.vercel.app");

    expect(
      resolveAppUrl({
        NODE_ENV: "production",
        VERCEL_ENV: "production",
        APP_URL: "https://www.ghchikkis.com/",
      }),
    ).toBe("https://www.ghchikkis.com");
  });
});

describe("pageMeta", () => {
  const meta = pageMeta({
    title: "Our story",
    description: "Two sisters and a family kitchen in Ahmedabad.",
    path: "/our-story",
  });

  it("puts the title, canonical and preview card on the same page", () => {
    expect(meta.title).toBe("Our story");
    expect(meta.description).toBe("Two sisters and a family kitchen in Ahmedabad.");
    expect(meta.alternates?.canonical).toBe("/our-story");
    expect(meta.openGraph?.url).toBe(`${env.appUrl}/our-story`);
    expect(meta.openGraph?.siteName).toBe(BRAND_NAME);
  });

  it("advertises llms.txt, RSS feed, JSON catalogue, and OpenSearch alternates", () => {
    expect(meta.alternates?.types).toMatchObject({
      "text/markdown": [{ url: "/llms.txt" }],
      "application/rss+xml": [{ url: "/feed.xml" }],
      "application/json": [{ url: "/catalogue.json" }],
      "application/opensearchdescription+xml": [{ url: "/opensearch.xml" }],
    });
    expect(meta.other).toMatchObject(GEO_META);
  });

  it("signs the preview card so a shared link reads as the brand", () => {
    expect(meta).toMatchObject({
      openGraph: { title: `Our story — ${BRAND_NAME}` },
      twitter: { card: "summary_large_image", title: `Our story — ${BRAND_NAME}` },
    });
  });

  it("always ships an image with dimensions and alt text", () => {
    expect(meta).toMatchObject({
      openGraph: {
        images: [{ width: 1200, height: 630, alt: expect.stringContaining("chikki") }],
      },
      twitter: { images: [expect.objectContaining({ url: "/og" })] },
    });
  });

  it("lets the home page keep the document title by passing none", () => {
    const home = pageMeta({ description: SITE_DESCRIPTION, path: "/" });
    expect(home.title).toBeUndefined();
    expect(home.openGraph?.title).toBe(SITE_TITLE);
    expect(home.alternates?.canonical).toBe("/");
  });

  it("uses the brand line as the fallback description source, not a placeholder", () => {
    expect(SITE_TITLE).toContain("chikki");
    expect(SITE_DESCRIPTION).toContain("Ahmedabad");
    expect(BRAND_TAGLINE).toBe("Ghar ki Gud-crafted Chikki's");
    expect(BRAND_COUPLET).toBe("Gud ki mithaas, Ghee ki richness.");
  });
});

describe("productPrimaryImage", () => {
  it("prefers uploaded media over local shipped assets", () => {
    expect(
      productPrimaryImage("groundnut-chikki", [
        { url: "https://res.cloudinary.com/demo/image/upload/v1/chikki.jpg", alt: "Custom" },
      ]),
    ).toBe("https://res.cloudinary.com/demo/image/upload/v1/chikki.jpg");
  });

  it("falls back to the shipped product photograph when media is empty", () => {
    expect(productPrimaryImage("groundnut-chikki", [])).toBe(
      "/products/groundnut-chikki.jpg",
    );
  });

  it("falls back to dynamic OG route for newly created custom varieties without photos", () => {
    expect(productPrimaryImage("bespoke-rose-chikki", [])).toBe(
      "/og?variety=bespoke-rose-chikki",
    );
  });
});

describe("structured-data builders", () => {
  const business = defaultSettings().business;
  const products = buildFallbackProducts("2026-11-25T00:00:00.000Z");

  it("builds a rich Paldi Ahmedabad Bakery/LocalBusiness graph without fabricated reviews", () => {
    const org = organizationSchema({ business, reviews: null });
    expect(org["@type"]).toEqual(["Bakery", "LocalBusiness", "Organization"]);
    expect(org.address).toMatchObject({
      postalCode: "380007",
      addressLocality: "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    });
    expect(org.aggregateRating).toBeUndefined();
  });

  it("includes aggregateRating only when real Google Places snapshot data exists", () => {
    const org = organizationSchema({
      business,
      reviews: {
        placeId: "abc",
        name: "GH Chikkis",
        rating: 4.9,
        total: 42,
        reviews: [{ author: "Aarav", rating: 5, text: "Amazing crisp chikki!", when: "2 weeks ago" }],
        fetchedAt: "2026-11-25T00:00:00.000Z",
      },
    });
    expect(org.aggregateRating).toMatchObject({
      ratingValue: 4.9,
      reviewCount: 42,
    });
  });

  it("points WebSite SearchAction to the personalized /chikki finder", () => {
    const site = websiteSchema(business);
    expect(site.potentialAction).toMatchObject({
      "@type": "SearchAction",
      target: {
        urlTemplate: `${env.appUrl}/chikki?q={search_term_string}`,
      },
    });
  });

  it("never exposes hidden internal pricing or fake zero prices in Product schema", () => {
    const withInternalPrice = {
      ...products[0],
      packaging: [
        { id: "p1", label: "250 g", grams: 250, standardPricePaise: 20000 },
      ],
    };
    const schema = productSchema(withInternalPrice, business, null);
    expect(schema.image).toEqual([`${env.appUrl}/products/groundnut-chikki.jpg`]);
    expect(schema.offers).toBeUndefined();
  });
});
