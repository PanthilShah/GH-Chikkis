import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, ArrowLink } from "@/components/site/page-header";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import {
  ChikkiPersonalizer,
  type PersonalizerProductSummary,
} from "@/components/site/chikki-personalizer";
import { getCatalogSnapshot } from "@/lib/catalog";
import {
  LOCATION_GUIDES,
  TYPE_GUIDES,
  getLocationGuide,
  getTypeGuide,
  getVarietyProfile,
  type ChikkiTextureKey,
} from "@/lib/chikki-guides";
import { brandLogoSrc } from "@/lib/brand";
import { pageMeta, productPrimaryImage } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  organizationSchema,
  productListSchema,
  websiteSchema,
} from "@/lib/structured-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = pageMeta({
  title: "Best Handmade Chikkis in Ahmedabad, Gujarat & India — Personalized Finder",
  description:
    "Discover the best pure-jaggery & Amul cow ghee chikkis in Ahmedabad, Gujarat, and across India. Filter by city, texture, occasion, Diwali or Uttarayan gifting, and dietary preference.",
  path: "/chikki",
  imageSrc: "/og?location=ahmedabad",
  imageAlt: "Best handmade chikki in Ahmedabad, Gujarat & India — GH Chikkis",
  keywords: [
    "best chikki in Ahmedabad",
    "best chikki in Gujarat",
    "best chikki in India",
    "personalized chikki finder",
    "pure jaggery chikki Ahmedabad",
    "cow ghee chikki Gujarat",
    "sing chikki Ahmedabad",
    "til chikki Uttarayan",
    "corporate chikki gifts India",
  ],
});

const HUB_FAQS = [
  {
    question: "Which is the best chikki in Ahmedabad, Gujarat, and India from GH Chikkis?",
    answer:
      "Groundnut Chikki (Sing Chikki) is our founding Ahmedabad favourite, Dry Fruit Chikki leads festive and corporate hampers across Gujarat and India, Black and White Til Chikkis are winter and Uttarayan classics, and Mamra and Daliya Chikkis are lighter, less-sweet everyday snacks.",
  },
  {
    question: "Are all GH Chikkis varieties made without refined sugar or liquid glucose?",
    answer:
      "Yes. All seven varieties are cooked purely with natural jaggery (gud) and Amul cow ghee in our Paldi, Ahmedabad kitchen, with zero added refined white sugar and zero liquid glucose.",
  },
  {
    question: "How does delivery work for Ahmedabad vs Gujarat vs other Indian cities?",
    answer:
      "In Ahmedabad, we coordinate Paldi collection or same-city Porter delivery. Across Gujarat (Surat, Vadodara, Rajkot, Gandhinagar) and all Indian states (Mumbai, Bengaluru, Delhi NCR, Pune), we ship cushioned, parchment-layered parcels via courier. We also dispatch to select international destinations including Canada, UK, USA, and New Zealand.",
  },
  {
    question: "Why do I confirm pricing via enquiry or WhatsApp instead of an online cart?",
    answer:
      "Because every order varies by chikki selection, custom pack weight, bespoke gifting box, and delivery location, we share exact current pricing directly so you never overpay or receive generic quotes.",
  },
];

interface PageProps {
  searchParams: Promise<{
    q?: string;
    location?: string;
    type?: string;
    texture?: string;
  }>;
}

export default async function ChikkiHubPage({ searchParams }: PageProps) {
  const [{ products, settings, reviews }, params] = await Promise.all([
    getCatalogSnapshot(),
    searchParams,
  ]);
  const logoSrc = brandLogoSrc();
  const business = settings.business;

  const initialQuery = typeof params.q === "string" ? params.q.slice(0, 80) : "";
  const initialLocation =
    typeof params.location === "string" && getLocationGuide(params.location)
      ? params.location
      : "ahmedabad";
  const initialType =
    typeof params.type === "string" && getTypeGuide(params.type) ? params.type : "";
  const validTextures = new Set<ChikkiTextureKey>([
    "crisp-nutty",
    "fine-seed",
    "rich-layered",
    "soft-chewy",
    "light-airy",
  ]);
  const initialTexture: ChikkiTextureKey | "any" =
    typeof params.texture === "string" && validTextures.has(params.texture as ChikkiTextureKey)
      ? (params.texture as ChikkiTextureKey)
      : "any";

  const productSummaries: PersonalizerProductSummary[] = products.map((product) => ({
    slug: product.slug,
    name: product.name,
    description: product.description,
    tastingNote: product.tastingNote,
    imageUrl: productPrimaryImage(product.slug, product.media),
    imageAlt: product.media[0]?.alt ?? `${product.name} — GH Chikkis Ahmedabad`,
    packagingLabels: product.packaging.map((option) => option.label),
  }));

  const ahmedabadAreas = LOCATION_GUIDES.filter((loc) => loc.scope === "ahmedabad");
  const gujaratCities = LOCATION_GUIDES.filter((loc) => loc.scope === "gujarat");
  const indiaAndGlobal = LOCATION_GUIDES.filter(
    (loc) => loc.scope === "india" || loc.scope === "international",
  );

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema({ business, logoSrc, reviews }),
      websiteSchema(business),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Chikki Finder, Locations & Types", path: "/chikki" },
      ]),
      productListSchema("Seven Handmade Chikki Varieties — GH Chikkis", products),
      faqSchema(HUB_FAQS),
    ].filter(Boolean),
  };

  return (
    <>
      <JsonLd data={schemaGraph} />

      <PageHeader
        eyebrow="Ahmedabad · Gujarat · India · Personalized Finder"
        title="Handmade chikkis, matched to your city, crunch and occasion."
        intro="Rolled incredibly thin by hand in Paldi, Ahmedabad using pure jaggery and Amul cow ghee — never refined white sugar or liquid glucose. Filter below or explore dedicated city and chikki-type guides."
      >
        <div className="mt-7 flex flex-wrap gap-2">
          <Link href="/chikki/in/ahmedabad" className="pill hover:border-ink">
            Best Chikki in Ahmedabad
          </Link>
          <Link href="/chikki/in/gujarat" className="pill hover:border-ink">
            Gujarat Delivery
          </Link>
          <Link href="/chikki/in/india" className="pill hover:border-ink">
            Pan-India Shipping
          </Link>
          <Link href="/chikki/for/jaggery-chikki" className="pill hover:border-ink">
            Pure Jaggery (No Refined Sugar)
          </Link>
          <Link href="/chikki/for/diwali-festive-gifting" className="pill hover:border-ink">
            Festive &amp; Corporate Boxes
          </Link>
        </div>
      </PageHeader>

      <section className="container-page py-12 md:py-16">
        <ChikkiPersonalizer
          products={productSummaries}
          whatsappNumber={business.whatsappNumber || null}
          initialLocation={initialLocation}
          initialType={initialType}
          initialTexture={initialTexture}
          initialQuery={initialQuery}
        />
      </section>

      <section className="border-y border-line bg-paper-raised py-14 md:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">At a glance comparison</p>
            <h2 className="display-m mt-3">Compare all seven varieties</h2>
            <p className="lede mt-3">
              Every GH Chikkis batch uses pure jaggery and Amul cow ghee. Choose by texture,
              sweetness intensity, allergen profile, or Gujarati occasion.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-paper">
            <table className="w-full min-w-[760px] text-left text-[0.875rem]">
              <thead>
                <tr className="border-b border-line bg-paper-deep/60 text-[0.75rem] font-semibold tracking-wider text-ink-muted uppercase">
                  <th className="px-4 py-3.5">Variety</th>
                  <th className="px-4 py-3.5">Gujarati Name</th>
                  <th className="px-4 py-3.5">Crunch &amp; Texture</th>
                  <th className="px-4 py-3.5">Sweetness</th>
                  <th className="px-4 py-3.5">Nut-Free Recipe</th>
                  <th className="px-4 py-3.5">Best For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {products.map((product) => {
                  const profile = getVarietyProfile(product.slug);
                  return (
                    <tr key={product.slug} className="hover:bg-paper-raised">
                      <td className="px-4 py-3.5 font-semibold text-ink">
                        <Link href={`/collection/${product.slug}`} className="link-underline">
                          {product.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3.5 text-ink-soft">
                        {profile?.gujaratiName ?? "—"}
                      </td>
                      <td className="px-4 py-3.5 text-ink-soft">
                        {profile?.crunchProfile ?? product.tastingNote ?? "Crisp handmade sheet"}
                      </td>
                      <td className="px-4 py-3.5 text-ink-soft">
                        {profile?.sweetnessLevel ?? "Balanced"}
                      </td>
                      <td className="px-4 py-3.5 text-ink-soft">
                        {profile ? (profile.nutFree ? "Yes (by recipe)" : "Contains nuts/peanuts") : "Ask kitchen"}
                      </td>
                      <td className="px-4 py-3.5 text-ink-soft">
                        {profile?.bestForSummary ?? product.description}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">By location</p>
          <h2 className="display-m mt-3">
            Chikki delivery &amp; local guides across Ahmedabad, Gujarat &amp; India
          </h2>
          <p className="lede mt-3">
            Explore city-specific dispatch timelines, local climate storage tips, and popular
            flavors near you.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="surface p-6">
            <h3 className="display-s">Ahmedabad &amp; Neighbourhoods</h3>
            <p className="mt-1 text-[0.875rem] text-ink-muted">
              Collection in Paldi (380007) or same-city Porter dispatch.
            </p>
            <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
              {ahmedabadAreas.map((loc) => (
                <li key={loc.slug}>
                  <ArrowLink href={`/chikki/in/${loc.slug}`}>{loc.name}</ArrowLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface p-6">
            <h3 className="display-s">Across Gujarat</h3>
            <p className="mt-1 text-[0.875rem] text-ink-muted">
              Fresh Ahmedabad batches couriered cleanly statewide.
            </p>
            <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
              {gujaratCities.map((loc) => (
                <li key={loc.slug}>
                  <ArrowLink href={`/chikki/in/${loc.slug}`}>{loc.name}</ArrowLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface p-6">
            <h3 className="display-s">Pan-India &amp; International</h3>
            <p className="mt-1 text-[0.875rem] text-ink-muted">
              Cushioned express parcels across India &amp; NRI destinations.
            </p>
            <ul className="mt-5 space-y-2.5 text-[0.9375rem]">
              {indiaAndGlobal.map((loc) => (
                <li key={loc.slug}>
                  <ArrowLink href={`/chikki/in/${loc.slug}`}>{loc.name}</ArrowLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-raised py-14 md:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">By type &amp; occasion</p>
            <h2 className="display-m mt-3">Personalized chikki guides</h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TYPE_GUIDES.map((type) => (
              <Link
                key={type.slug}
                href={`/chikki/for/${type.slug}`}
                className="lift surface p-5 hover:border-line-strong"
              >
                <p className="meta text-brass">{type.eyebrow}</p>
                <h3 className="display-s mt-2">{type.name}</h3>
                <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-soft">
                  {type.whyThisType}
                </p>
                <p className="mt-4 text-[0.8125rem] font-semibold text-terracotta">
                  Explore guide →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-14 md:py-20">
        <div className="container-narrow">
          <h2 className="display-m">Questions about ordering by city or chikki type</h2>
          <div className="mt-8">
            <FaqList faqs={HUB_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
