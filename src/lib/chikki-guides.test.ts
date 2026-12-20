import { describe, expect, it } from "vitest";
import {
  GIFT_BOX_SUMMARIES,
  LOCATION_GUIDES,
  TYPE_GUIDES,
  VARIETY_PROFILES,
  buildFallbackProducts,
  getLocationGuide,
  getTypeGuide,
  getVarietyProfile,
  recommendChikkis,
} from "./chikki-guides";

describe("chikki-guides catalog integrity", () => {
  const varietySlugs = new Set(VARIETY_PROFILES.map((item) => item.slug));

  it("contains all seven core varieties with unique slugs and Gujarati names", () => {
    expect(VARIETY_PROFILES).toHaveLength(7);
    expect(varietySlugs.size).toBe(7);
    for (const profile of VARIETY_PROFILES) {
      expect(profile.gujaratiName.length).toBeGreaterThan(0);
      expect(profile.aliases.length).toBeGreaterThan(0);
    }
  });

  it("has unique location slugs and every recommendedSlugs entry exists in VARIETY_PROFILES", () => {
    const slugs = new Set(LOCATION_GUIDES.map((loc) => loc.slug));
    expect(slugs.size).toBe(LOCATION_GUIDES.length);
    for (const loc of LOCATION_GUIDES) {
      expect(loc.faqs.length).toBeGreaterThanOrEqual(3);
      for (const rec of loc.recommendedSlugs) {
        expect(varietySlugs.has(rec)).toBe(true);
      }
    }
    expect(getLocationGuide("ahmedabad")).toBeDefined();
    expect(getLocationGuide("gujarat")).toBeDefined();
    expect(getLocationGuide("india")).toBeDefined();
  });

  it("has unique type slugs and every recommendedSlugs entry exists in VARIETY_PROFILES", () => {
    const slugs = new Set(TYPE_GUIDES.map((type) => type.slug));
    expect(slugs.size).toBe(TYPE_GUIDES.length);
    for (const type of TYPE_GUIDES) {
      expect(type.faqs.length).toBeGreaterThanOrEqual(3);
      for (const rec of type.recommendedSlugs) {
        expect(varietySlugs.has(rec)).toBe(true);
      }
    }
    expect(getTypeGuide("jaggery-chikki")).toBeDefined();
    expect(getTypeGuide("corporate-gifting")).toBeDefined();
  });

  it("includes keepsake gift box metadata and builds 7 fallback products", () => {
    expect(GIFT_BOX_SUMMARIES.length).toBe(3);
    const fallback = buildFallbackProducts("2026-11-25T00:00:00.000Z");
    expect(fallback).toHaveLength(7);
    expect(getVarietyProfile("groundnut-chikki")?.name).toBe("Groundnut Chikki");
  });
});

describe("recommendChikkis personalization engine", () => {
  it("prioritizes festive dry fruit and keepsake favorites for Diwali gifting", () => {
    const results = recommendChikkis({
      locationSlug: "ahmedabad",
      typeSlug: "diwali-festive-gifting",
    });
    expect(results[0].profile.slug).toBe("dry-fruit-chikki");
  });

  it("filters out peanut and tree-nut varieties when nutFreeOnly is true", () => {
    const results = recommendChikkis({ nutFreeOnly: true });
    const slugs = results.map((entry) => entry.profile.slug);
    expect(slugs).not.toContain("groundnut-chikki");
    expect(slugs).not.toContain("dry-fruit-chikki");
    expect(slugs).toContain("white-til-chikki");
    expect(slugs).toContain("mamra-chikki");
  });

  it("matches regional aliases and Gujarati names via search query", () => {
    const singResults = recommendChikkis({ query: "sing" });
    expect(singResults[0].profile.slug).toBe("groundnut-chikki");

    const kopraResults = recommendChikkis({ query: "kopra" });
    expect(kopraResults[0].profile.slug).toBe("coconut-chikki");

    const gujaratiTil = recommendChikkis({ query: "કાળા તલ" });
    expect(gujaratiTil[0].profile.slug).toBe("black-til-chikki");
  });

  it("respects texture filtering and international travel resilience", () => {
    const airy = recommendChikkis({ texture: "light-airy" });
    expect(airy[0].profile.slug).toBe("mamra-chikki");

    const intl = recommendChikkis({ locationSlug: "international" });
    expect(intl[0].reasons.some((r) => r.includes("transit"))).toBe(true);
  });
});
