import type { MetadataRoute } from "next";
import { BRAND_NAME, BRAND_TAGLINE, SITE_DESCRIPTION } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND_NAME} — ${BRAND_TAGLINE}`,
    short_name: BRAND_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#f6f1e6",
    theme_color: "#46512f",
    lang: "en-IN",
    categories: ["food", "shopping", "lifestyle"],
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
    shortcuts: [
      {
        name: "Chikki Collection",
        short_name: "Collection",
        url: "/collection",
        description: "Explore all seven handmade jaggery & cow ghee chikki varieties.",
      },
      {
        name: "Personalized Chikki Finder",
        short_name: "Finder",
        url: "/chikki",
        description: "Find chikkis tailored to your city, taste, and occasion.",
      },
      {
        name: "Gift Atelier",
        short_name: "Gifting",
        url: "/gifting",
        description: "Configure bespoke corporate and Diwali keepsake boxes.",
      },
      {
        name: "Send an Enquiry",
        short_name: "Enquire",
        url: "/contact#enquiry",
        description: "Confirm pricing, weights, and delivery directly with our Ahmedabad kitchen.",
      },
    ],
  };
}
