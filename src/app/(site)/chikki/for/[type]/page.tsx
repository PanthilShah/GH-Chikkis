import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gift, Sparkles } from "lucide-react";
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
  getTypeGuide,
  getVarietyProfile,
} from "@/lib/chikki-guides";
import { pageMeta, productPrimaryImage } from "@/lib/seo";
import { typeGuideGraph } from "@/lib/structured-data";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ type: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { type } = await params;
  const guide = getTypeGuide(type);
  if (!guide) {
    return { title: "Guide not found", robots: { index: false, follow: false } };
  }

  return pageMeta({
    title: guide.title,
    description: guide.metaDescription,
    path: `/chikki/for/${guide.slug}`,
    imageSrc: `/og?type=${encodeURIComponent(guide.slug)}`,
    imageAlt: `${guide.name} — GH Chikkis Ahmedabad`,
    keywords: guide.keywords,
  });
}

export default async function TypeChikkiPage({ params }: PageProps) {
  const { type } = await params;
  const guide = getTypeGuide(type);
  if (!guide) notFound();

  const { products, settings, reviews } = await getCatalogSnapshot();
  const business = settings.business;

  const matchedProducts = guide.recommendedSlugs
    .map((slug) => products.find((item) => item.slug === slug))
    .filter((item): item is (typeof products)[number] => Boolean(item));
  const displayProducts = matchedProducts.length > 0 ? matchedProducts : products;

  const productSummaries: PersonalizerProductSummary[] = products.map((product) => ({
    slug: product.slug,
    name: product.name,
    description: product.description,
    tastingNote: product.tastingNote,
    imageUrl: productPrimaryImage(product.slug, product.media),
    imageAlt: product.media[0]?.alt ?? `${product.name} — GH Chikkis`,
    packagingLabels: product.packaging.map((option) => option.label),
  }));

  const otherTypes = TYPE_GUIDES.filter((item) => item.slug !== guide.slug);

  return (
    <>
      <JsonLd
        data={typeGuideGraph({
          guide,
          products: displayProducts,
          business,
          reviews,
        })}
      />

      <PageHeader
        eyebrow={guide.eyebrow}
        title={guide.h1}
        intro={guide.intro}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href={`/contact?type=${encodeURIComponent(guide.slug)}#enquiry`}
            className="btn btn-solid"
          >
            Enquire for {guide.shortLabel}
          </Link>
          <Link href="/gifting" className="btn btn-outline">
            Customize inside Gift Atelier
          </Link>
        </div>
      </PageHeader>

      <section className="container-page py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="surface p-6 md:p-7">
            <Sparkles className="size-5 text-terracotta" aria-hidden="true" />
            <h2 className="display-s mt-3">Why choose this style</h2>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
              {guide.whyThisType}
            </p>
          </div>
          <div className="surface p-6 md:p-7">
            <Gift className="size-5 text-olive" aria-hidden="true" />
            <h2 className="display-s mt-3">Packaging &amp; ordering tip</h2>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">
              <strong className="text-ink">{guide.recommendedPackaging}.</strong>{" "}
              {guide.occasionTip}
            </p>
          </div>
        </div>
      </section>

      <section className="container-page pb-14 md:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Recommended varieties</p>
            <h2 className="display-m mt-3">Best GH Chikkis matches for {guide.name}</h2>
          </div>
          <ArrowLink href="/collection">Full 7-variety catalogue</ArrowLink>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {displayProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="surface mt-10 p-6">
          <h3 className="display-s">Ingredient &amp; sweetness snapshot</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {displayProducts.map((product) => {
              const profile = getVarietyProfile(product.slug);
              return (
                <div
                  key={product.slug}
                  className="rounded-xl border border-line bg-paper p-4"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <Link
                      href={`/collection/${product.slug}`}
                      className="font-display text-lg font-semibold link-underline"
                    >
                      {product.name}
                    </Link>
                    {profile ? (
                      <span className="meta">{profile.gujaratiName}</span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-[0.8125rem] text-ink-soft">
                    {profile?.crunchProfile ?? product.tastingNote} ·{" "}
                    {profile?.sweetnessLevel ?? "Balanced"}
                  </p>
                  <p className="mt-1.5 text-[0.8125rem] text-ink-muted">
                    {product.allergens || profile?.allergensNote}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-page pb-14 md:pb-20">
        <ChikkiPersonalizer
          products={productSummaries}
          whatsappNumber={business.whatsappNumber || null}
          initialType={guide.slug}
        />
      </section>

      <section className="border-t border-line bg-paper-raised py-14 md:py-20">
        <div className="container-narrow">
          <h2 className="display-m">Common questions about {guide.name}</h2>
          <div className="mt-8">
            <FaqList faqs={guide.faqs} />
          </div>
        </div>
      </section>

      <section className="border-t border-line py-12">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow">Order by location</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {LOCATION_GUIDES.slice(0, 8).map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/chikki/in/${loc.slug}`}
                  className="pill hover:border-ink"
                >
                  {loc.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">Other chikki types</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {otherTypes.map((item) => (
                <Link
                  key={item.slug}
                  href={`/chikki/for/${item.slug}`}
                  className="pill hover:border-ink"
                >
                  {item.shortLabel}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
