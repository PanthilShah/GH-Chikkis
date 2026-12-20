import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { ProductCard } from "@/components/site/product-card";
import { JsonLd } from "@/components/site/json-ld";
import { contentText, getPublishedContent } from "@/lib/content";
import { getReviewsSnapshot } from "@/lib/google-reviews";
import { listActiveProducts } from "@/lib/products";
import { getSettings } from "@/lib/settings";
import { absoluteUrl, pageMeta } from "@/lib/seo";
import {
  breadcrumbSchema,
  organizationSchema,
  productListSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = pageMeta({
  title: "Chikki Collection",
  description:
    "Seven handmade chikki varieties from Paldi, Ahmedabad — groundnut, white and black til, dry fruit, coconut, mamra and daliya. Made with pure jaggery and Amul cow ghee; prices shared directly.",
  path: "/collection",
  keywords: [
    "GH Chikkis collection",
    "handmade chikki varieties Ahmedabad",
    "groundnut til dry fruit coconut mamra daliya chikki",
    "pure jaggery chikki Gujarat",
  ],
});

export default async function CollectionPage() {
  const [content, products, settings, reviews] = await Promise.all([
    getPublishedContent("collection"),
    listActiveProducts(),
    getSettings(),
    getReviewsSnapshot().catch(() => null),
  ]);

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema({ business: settings.business, reviews }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Chikki Collection", path: "/collection" },
      ]),
      {
        "@type": "CollectionPage",
        name: "GH Chikkis Collection — Seven Handmade Varieties",
        description: contentText(content, "intro"),
        url: absoluteUrl("/collection"),
        inLanguage: "en-IN",
      },
      ...(products.length > 0
        ? [productListSchema("GH Chikkis Varieties", products)]
        : []),
    ],
  };

  return (
    <>
      <JsonLd data={schemaGraph} />

      <PageHeader
        eyebrow={contentText(content, "eyebrow")}
        title={contentText(content, "title")}
        intro={contentText(content, "intro")}
      />

      <section className="container-page py-14 md:py-20">
        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="surface p-8 text-center">
            <p className="display-s">The collection is being updated.</p>
            <p className="mt-2 text-ink-soft">
              Please check back shortly, or ask us directly about what is available this week.
            </p>
            <Link href="/contact#enquiry" className="btn btn-solid mt-6">
              Ask what is available
            </Link>
          </div>
        )}

        <div className="surface mt-12 grid gap-6 p-7 md:grid-cols-[1fr_auto] md:items-center md:p-9">
          <div>
            <h2 className="display-s">Prices, packaging and custom weights</h2>
            <p className="mt-2 max-w-2xl text-[0.9375rem] leading-relaxed text-ink-soft">
              {contentText(content, "note")}
            </p>
          </div>
          <Link href="/contact#enquiry" className="btn btn-solid">
            Start an enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
