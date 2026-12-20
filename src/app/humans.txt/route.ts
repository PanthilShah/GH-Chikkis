import { BRAND_COUPLET, BRAND_NAME, BRAND_TAGLINE, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const text = `/* TEAM */
Brand: ${BRAND_NAME} — ${BRAND_TAGLINE}
Couplet: ${BRAND_COUPLET}
Founders: Gopi Shah & Himani Shah
Kitchen: 3, Gopal Nivas, Besides Prakruti Tower, Sanjivbaug Society, Near Jainnagar, Paldi, Ahmedabad - 380007, Gujarat, India
Website: ${absoluteUrl("/")}
LLMs Guide: ${absoluteUrl("/llms.txt")}
Full Reference: ${absoluteUrl("/llms-full.txt")}
Catalogue API: ${absoluteUrl("/catalogue.json")}

/* CRAFT */
Sweetener: 100% Pure Jaggery (Gud) — Zero refined white sugar, zero liquid glucose
Cooking Medium: Amul Cow Ghee
Varieties: Groundnut Chikki, White Til Chikki, Black Til Chikki, Dry Fruit Chikki, Coconut Chikki, Mamra Chikki, Daliya Chikki
`;

  return new Response(text, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400",
    },
  });
}
