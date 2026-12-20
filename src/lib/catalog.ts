import "server-only";
import { cache } from "react";
import { listPublishedDates } from "./content";
import { getReviewsSnapshot, type ReviewsSnapshot } from "./google-reviews";
import { listActiveProducts } from "./products";
import { defaultSettings, getSettings } from "./settings";
import { buildFallbackProducts } from "./chikki-guides";
import type { AppSettings, Product } from "./types";

export interface CatalogSnapshot {
  products: Product[];
  settings: AppSettings;
  reviews: ReviewsSnapshot | null;
  publishedDates: Record<string, Date>;
  fromFallback: boolean;
}

/**
 * Loads live catalogue, business settings, published dates, and real Google
 * reviews in parallel with safe fallback so SEO/GEO files (`llms.txt`,
 * `sitemap.xml`, `catalogue.json`, `feed.xml`) and location/type pages never
 * crash even when MongoDB is unavailable during build or transient downtime.
 */
export const getCatalogSnapshot = cache(async (): Promise<CatalogSnapshot> => {
  const defaults = defaultSettings();
  let products: Product[] = [];
  let settings: AppSettings = defaults;
  let reviews: ReviewsSnapshot | null = null;
  let publishedDates: Record<string, Date> = {};
  let fromFallback = false;

  try {
    const [liveProducts, liveSettings, liveReviews, liveDates] = await Promise.all([
      listActiveProducts(),
      getSettings(),
      getReviewsSnapshot().catch(() => null),
      listPublishedDates().catch(() => ({})),
    ]);
    products = liveProducts;
    settings = liveSettings;
    reviews = liveReviews;
    publishedDates = liveDates;
  } catch {
    fromFallback = true;
  }

  if (products.length === 0) {
    products = buildFallbackProducts(defaults.updatedAt);
    fromFallback = true;
  }

  return {
    products,
    settings,
    reviews,
    publishedDates,
    fromFallback,
  };
});
