import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { env } from "@/lib/env";
import {
  ALTERNATE_FEED_TYPES,
  BRAND_NAME,
  GEO_META,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/seo";
import "./globals.css";

// A soft-serif with cut terminals for the voice of the brand, a plain humanist
// sans for everything the reader has to parse. Both are variable, so optical
// sizing can do the work of a separate display cut.
const displayFace = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
  variable: "--font-display-face",
  display: "swap",
});

const bodyFace = Instrument_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-body-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.appUrl),
  title: {
    default: SITE_TITLE,
    template: `%s — ${BRAND_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: BRAND_NAME,
  category: "Food & Beverages",
  referrer: "origin-when-cross-origin",
  authors: [
    { name: "Gopi Shah", url: `${env.appUrl}/our-story` },
    { name: "Himani Shah", url: `${env.appUrl}/our-story` },
  ],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  formatDetection: { telephone: false },
  manifest: "/manifest.webmanifest",
  alternates: {
    types: {
      "text/markdown": [...ALTERNATE_FEED_TYPES["text/markdown"]],
      "application/rss+xml": [...ALTERNATE_FEED_TYPES["application/rss+xml"]],
      "application/json": [...ALTERNATE_FEED_TYPES["application/json"]],
      "application/opensearchdescription+xml": [
        ...ALTERNATE_FEED_TYPES["application/opensearchdescription+xml"],
      ],
    },
  },
  keywords: [
    "GH Chikkis",
    "best chikki in Ahmedabad",
    "homemade chikki Ahmedabad",
    "best chikki in Gujarat",
    "handmade chikki India",
    "pure jaggery chikki",
    "gud chikki",
    "cow ghee chikki",
    "no refined sugar chikki",
    "groundnut chikki",
    "sing chikki Ahmedabad",
    "white til chikki",
    "black til chikki",
    "dry fruit chikki",
    "coconut chikki",
    "mamra chikki",
    "daliya chikki",
    "Paldi Ahmedabad chikki",
    "corporate gifting Ahmedabad",
    "Diwali chikki gift box",
    "Uttarayan til chikki",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    ...GEO_META,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e6",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${bodyFace.variable} ${displayFace.variable}`}
      suppressHydrationWarning
    >
      <body>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
