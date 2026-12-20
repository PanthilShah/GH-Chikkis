import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/site/json-ld";
import { ProductPhoto } from "@/components/site/product-art";
import { ProductCard } from "@/components/site/product-card";
import { FaqList } from "@/components/site/faq-list";
import { ArrowLink } from "@/components/site/page-header";
import { getCatalogSnapshot } from "@/lib/catalog";
import {
  LOCATION_GUIDES,
  getLocationGuide,
  getVarietyProfile,
} from "@/lib/chikki-guides";
import { waLink, whatsappMessageForProduct } from "@/lib/phone";
import { pageMeta } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  organizationSchema,
  productSchema,
} from "@/lib/structured-data";
import { toLines } from "@/lib/text";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ location: string; variety: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { location, variety } = await params;
  const locGuide = getLocationGuide(location);
  const { products } = await getCatalogSnapshot();
  const product = products.find((item) => item.slug === variety);

  if (!locGuide || !product) {
    return { title: "Guide not found", robots: { index: false, follow: false } };
  }

  const profile = getVarietyProfile(product.slug);
  const title = `${product.name} in ${locGuide.shortName} — Pure Jaggery & Cow Ghee`;
  const description = `Order handmade ${product.name}${profile ? ` (${profile.gujaratiName})` : ""} delivered to ${locGuide.name} from GH Chikkis, Paldi Ahmedabad. ${locGuide.deliveryMethod}.`;

  return pageMeta({
    title,
    description: description.slice(0, 158),
    path: `/chikki/in/${locGuide.slug}/${product.slug}`,
    imageSrc: `/og?location=${encodeURIComponent(locGuide.slug)}&variety=${encodeURIComponent(product.slug)}`,
    imageAlt: `${product.name} in ${locGuide.name} — GH Chikkis`,
    keywords: [
      `${product.name} ${locGuide.shortName}`,
      `${product.name} Ahmedabad`,
      ...(profile ? profile.aliases.map((alias) => `${alias} ${locGuide.shortName}`) : []),
      ...locGuide.keywords,
    ],
  });
}

export default async function LocationVarietyPage({ params }: PageProps) {
  const { location, variety } = await params;
  const locGuide = getLocationGuide(location);
  const { products, settings, reviews } = await getCatalogSnapshot();
  const product = products.find((item) => item.slug === variety);

  if (!locGuide || !product) notFound();

  const business = settings.business;
  const profile = getVarietyProfile(product.slug);
  const primary = product.media[0];
  const ingredients = toLines(product.ingredients || profile?.defaultIngredients || "");
  const highlights = toLines(
    product.nutritionHighlights || profile?.defaultNutritionHighlights || "",
  );
  const allergens = product.allergens || profile?.allergensNote;
  const related = products.filter((item) => item.slug !== product.slug).slice(0, 3);

  const pagePath = `/chikki/in/${locGuide.slug}/${product.slug}`;
  const enquiryHref = `/contact?product=${encodeURIComponent(product.slug)}&location=${encodeURIComponent(locGuide.slug)}#enquiry`;
  const whatsappHref = business.whatsappNumber
    ? waLink(
        business.whatsappNumber,
        `${whatsappMessageForProduct(product.name)} (Delivery / pickup for ${locGuide.name})`,
      )
    : null;

  const faqs = [
    {
      question: `How is ${product.name} delivered to ${locGuide.name}?`,
      answer: `${locGuide.deliveryMethod}. ${locGuide.leadTimeNote}`,
    },
    {
      question: `How should I store ${product.name} in ${locGuide.shortName}?`,
      answer: `${profile?.storageTip ?? "Store in an airtight container away from moisture and heat."} ${locGuide.climateStorageTip}`,
    },
    {
      question: `What are the ingredients in GH Chikkis ${product.name}?`,
      answer: `${ingredients.length > 0 ? ingredients.join(", ") : "Handcrafted in small batches with pure jaggery and Amul cow ghee."} Always zero refined white sugar and zero liquid glucose.`,
    },
    {
      question: `What pack sizes of ${product.name} can I order in ${locGuide.shortName}?`,
      answer: `Standard sizes are ${product.packaging.map((o) => o.label).join(" and ") || "250 g and 500 g"}, plus custom kilogram boxes and keepsake Diwali or wedding gift chests.`,
    },
  ];

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema({
        business,
        reviews,
        areaServedOverride: [locGuide.name, locGuide.regionLabel, ...locGuide.neighborhoodsOrCities],
      }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: locGuide.shortName, path: `/chikki/in/${locGuide.slug}` },
        { name: product.name, path: pagePath },
      ]),
      productSchema(product, business, reviews, pagePath),
      faqSchema(faqs),
    ].filter(Boolean),
  };

  return (
    <>
      <JsonLd data={schemaGraph} />

      <section className="container-page py-10 md:py-16">
        <nav aria-label="Breadcrumb" className="meta">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/chikki" className="link-underline">
                Chikki Finder
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={`/chikki/in/${locGuide.slug}`} className="link-underline">
                {locGuide.shortName}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-line bg-paper-deep">
              {primary ? (
                <Image
                  src={primary.url}
                  alt={primary.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 44vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <ProductPhoto
                  slug={product.slug}
                  priority
                  sizes="(min-width: 1024px) 44vw, 100vw"
                />
              )}
            </div>

            <dl className="mt-6 grid grid-cols-2 divide-x divide-line border-y border-line text-center">
              <div className="px-3 py-4">
                <dt className="meta">Crafted in</dt>
                <dd className="mt-1 text-sm font-semibold">Paldi, Ahmedabad</dd>
              </div>
              <div className="px-3 py-4">
                <dt className="meta">Dispatched to</dt>
                <dd className="mt-1 text-sm font-semibold">{locGuide.shortName}</dd>
              </div>
            </dl>
          </div>

          <div>
            <p className="eyebrow">
              {locGuide.regionLabel}
              {profile ? ` · ${profile.gujaratiName}` : ""}
            </p>
            <h1 className="display-l mt-4">
              {product.name} in {locGuide.shortName}
            </h1>
            <p className="lede mt-5">{product.description}</p>
            {product.tastingNote ? (
              <p className="mt-3 text-[0.9375rem] text-ink-soft">
                <span className="font-semibold text-ink">Tasting note.</span>{" "}
                {product.tastingNote}
              </p>
            ) : null}

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={enquiryHref} className="btn btn-solid">
                Enquire for {locGuide.shortName}
              </Link>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  WhatsApp Kitchen
                </a>
              ) : null}
              <Link href={`/collection/${product.slug}`} className="btn btn-quiet">
                Main variety page →
              </Link>
            </div>

            <div className="surface mt-8 space-y-4 p-5">
              <h2 className="text-[0.9375rem] font-semibold">
                Delivery &amp; storage in {locGuide.name}
              </h2>
              <p className="text-[0.875rem] leading-relaxed text-ink-soft">
                <strong className="text-ink">Fulfilment:</strong> {locGuide.deliveryMethod}.{" "}
                {locGuide.leadTimeNote}
              </p>
              <p className="text-[0.875rem] leading-relaxed text-ink-soft">
                <strong className="text-ink">Freshness &amp; storage:</strong>{" "}
                {profile?.storageTip} {locGuide.climateStorageTip}
              </p>
              {ingredients.length > 0 ? (
                <p className="text-[0.875rem] leading-relaxed text-ink-soft">
                  <strong className="text-ink">Ingredients:</strong> {ingredients.join(", ")}.
                </p>
              ) : null}
              {highlights.length > 0 ? (
                <p className="text-[0.875rem] leading-relaxed text-ink-soft">
                  <strong className="text-ink">Natural nutrients:</strong>{" "}
                  {highlights.join(", ")}.
                </p>
              ) : null}
              {allergens ? (
                <p className="text-[0.8125rem] text-ink-muted">
                  <strong className="text-ink">Allergens:</strong> {allergens}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-raised py-14 md:py-20">
        <div className="container-narrow">
          <h2 className="display-m">
            {product.name} in {locGuide.shortName} — FAQs
          </h2>
          <div className="mt-8">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display-m">More varieties for {locGuide.shortName}</h2>
          <ArrowLink href={`/chikki/in/${locGuide.slug}`}>
            Full {locGuide.shortName} guide
          </ArrowLink>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>

        <div className="mt-10 border-t border-line pt-6">
          <p className="meta font-semibold text-ink">
            Order {product.name} in other cities:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {LOCATION_GUIDES.filter((loc) => loc.slug !== locGuide.slug)
              .slice(0, 8)
              .map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/chikki/in/${loc.slug}/${product.slug}`}
                  className="pill hover:border-ink"
                >
                  {loc.shortName}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
