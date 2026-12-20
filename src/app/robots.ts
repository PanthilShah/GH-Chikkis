import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

/**
 * Read at request time, not baked into the build: prerendering this file is how
 * a deployment ends up telling Google its sitemap lives on localhost.
 */
export const dynamic = "force-dynamic";

const PUBLIC_ALLOW = [
  "/",
  "/chikki",
  "/chikki/",
  "/collection",
  "/collection/",
  "/gifting",
  "/our-story",
  "/process",
  "/faqs",
  "/contact",
  "/llms.txt",
  "/llms-full.txt",
  "/catalogue.json",
  "/feed.xml",
];

const PRIVATE_DISALLOW = ["/admin", "/admin/", "/login", "/api/"];

const AI_AND_SEARCH_AGENTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-Web",
  "Anthropic-ai",
  "Applebot",
  "Applebot-Extended",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_DISALLOW,
      },
      ...AI_AND_SEARCH_AGENTS.map((userAgent) => ({
        userAgent,
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      })),
    ],
    sitemap: `${env.appUrl}/sitemap.xml`,
    host: env.appUrl,
  };
}
