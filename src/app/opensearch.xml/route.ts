import { BRAND_NAME, absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<OpenSearchDescription xmlns="http://a9.com/-/spec/opensearch/1.1/">
  <ShortName>${BRAND_NAME}</ShortName>
  <Description>Search handmade pure jaggery chikkis in Ahmedabad, Gujarat &amp; India by variety, city, texture, or occasion.</Description>
  <Tags>chikki ahmedabad gujarat jaggery cow-ghee gifting</Tags>
  <Url type="text/html" method="get" template="${absoluteUrl("/chikki")}?q={searchTerms}" />
  <Image width="64" height="64" type="image/png">${absoluteUrl("/icon.png")}</Image>
  <InputEncoding>UTF-8</InputEncoding>
  <OutputEncoding>UTF-8</OutputEncoding>
</OpenSearchDescription>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/opensearchdescription+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400",
    },
  });
}
