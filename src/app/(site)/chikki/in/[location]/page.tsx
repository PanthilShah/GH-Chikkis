import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, ShieldCheck, ThermometerSun, Truck } from "lucide-react";
import { PageHeader, ArrowLink } from "@/components/site/page-header";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import { ProductCard } from "@/components/site/product-card";
import {
  ChikkiPersonalizer,
  type PersonalizerProductSummary,
} from "@/components/site/chikki-personalizer";
import { getCatalogSnapshot } from "@/lib/catalog";
import {
  LOCATION_GUIDES,
  TYPE_GUIDES,
  getLocationGuide,
  getVarietyProfile,
} from "@/lib/chikki-guides";
import { pageMeta, productPrimaryImage } from "@/lib/seo";
import { locationGuideGraph } from "@/lib/structured-data";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ location: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { location } = await params;
  const guide = getLocationGuide(location);
  if (!guide) {
    return { title: "Location not found", robots: { index: false, follow: false } };
  }

  return pageMeta({
    title: guide.title,
    description: guide.metaDescription,
    path: `/chikki/in/${guide.slug}`,
    imageSrc: `/og?location=${encodeURIComponent(guide.slug)}`,
    imageAlt: `${guide.name} — GH Chikkis handmade chikki delivery`,
    keywords: guide.keywords,
  });
}

export default async function LocationChikkiPage({ params }: PageProps) {
  const { location } = await params;
  const guide = getLocationGuide(location);
  if (!guide) notFound();

  const { products, settings, reviews } = await getCatalogSnapshot();
  const business = settings.business;

  const recommendedProducts = guide.recommendedSlugs
    .map((slug) => products.find((item) => item.slug === slug))
    .filter((item): item is (typeof products)[number] => Boolean(item));
  const displayRecommended =
    recommendedProducts.length > 0 ? recommendedProducts : products.slice(0, 4);

  const productSummaries: PersonalizerProductSummary[] = products.map((product) => ({
    slug: product.slug,
    name: product.name,
    description: product.description,
    tastingNote: product.tastingNote,
    imageUrl: productPrimaryImage(product.slug, product.media),
    imageAlt: product.media[0]?.alt ?? `${product.name} — GH Chikkis`,
    packagingLabels: product.packaging.map((option) => option.label),
  }));

  const otherLocations = LOCATION_GUIDES.filter((item) => item.slug !== guide.slug).slice(
    0,
    8,
  );

  return (
    <>
      <JsonLd
        data={locationGuideGraph({
          guide,
          products: displayRecommended,
          business,
          reviews,
        })}
      />

      <PageHeader
        eyebrow={guide.eyebrow}
        title={guide.h1}
        intro={guide.heroIntro}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={`/contact?location=${encodeURIComponent(guide.slug)}#enquiry`}
            className="btn btn-solid"
          >
            Enquire for {guide.shortName}
          </Link>
          <Link href="/gifting" className="btn btn-outline">
            Explore Gift Atelier
          </Link>
        </div>
      </PageHeader>

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="surface p-5">
            <Truck className="size-5 text-olive" aria-hidden="true" />
            <h2 className="display-s mt-3 text-[1.15rem]">Delivery &amp; Pickup</h2>
            <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">
              {guide.deliveryMethod}
            </p>
          </div>
          <div className="surface p-5">
            <MapPin className="size-5 text-terracotta" aria-hidden="true" />
            <h2 className="display-s mt-3 text-[1.15rem]">Dispatch Timeline</h2>
            <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">
              {guide.leadTimeNote}
            </p>
          </div>
          <div className="surface p-5">
            <ThermometerSun className="size-5 text-brass" aria-hidden="true" />
            <h2 className="display-s mt-3 text-[1.15rem]">Local Storage Advice</h2>
            <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">
              {guide.climateStorageTip}
            </p>
          </div>
          <div className="surface p-5">
            <ShieldCheck className="size-5 text-olive" aria-hidden="true" />
            <h2 className="display-s mt-3 text-[1.15rem]">Kitchen Standard</h2>
            <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-soft">
              100% pure jaggery &amp; Amul cow ghee. Zero refined sugar or liquid glucose.
            </p>
          </div>
        </div>

        <div className="surface mt-6 p-6 md:p-8">
          <p className="eyebrow">Local highlight · {guide.regionLabel}</p>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink-soft">
            {guide.localHighlight}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="meta mr-1 font-semibold text-ink">Areas served:</span>
            {guide.neighborhoodsOrCities.map((place) => (
              <span key={place} className="pill">
                {place}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-14 md:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Top picks for {guide.shortName}</p>
            <h2 className="display-m mt-3">Most requested varieties in {guide.shortName}</h2>
          </div>
          <ArrowLink href="/collection">View all 7 varieties</ArrowLink>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {displayRecommended.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-line bg-paper-raised p-5">
          <p className="meta font-semibold text-ink">
            Dedicated {guide.shortName} variety guides:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {products.map((product) => {
              const profile = getVarietyProfile(product.slug);
              return (
                <Link
                  key={product.slug}
                  href={`/chikki/in/${guide.slug}/${product.slug}`}
                  className="pill hover:border-ink"
                >
                  {product.name} in {guide.shortName}
                  {profile ? ` (${profile.gujaratiName})` : ""}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-page pb-14 md:pb-20">
        <ChikkiPersonalizer
          products={productSummaries}
          whatsappNumber={business.whatsappNumber || null}
          initialLocation={guide.slug}
          lockLocation={true}
        />
      </section>

      <section className="border-t border-line bg-paper-raised py-14 md:py-20">
        <div className="container-narrow">
          <h2 className="display-m">
            Questions about ordering chikki in {guide.shortName}
          </h2>
          <div className="mt-8">
            <FaqList faqs={guide.faqs} />
          </div>
        </div>
      </section>

      <section className="border-t border-line py-12">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow">Other delivery regions</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {otherLocations.map((loc) => (
                <Link key={loc.slug} href={`/chikki/in/${loc.slug}`} className="pill hover:border-ink">
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">Browse by type &amp; occasion</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {TYPE_GUIDES.slice(0, 6).map((type) => (
                <Link key={type.slug} href={`/chikki/for/${type.slug}`} className="pill hover:border-ink">
                  {type.shortLabel}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
