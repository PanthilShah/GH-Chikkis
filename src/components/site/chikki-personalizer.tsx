"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MapPin, Search, Sparkles, Truck } from "lucide-react";
import {
  LOCATION_GUIDES,
  TYPE_GUIDES,
  getLocationGuide,
  getTypeGuide,
  recommendChikkis,
  type ChikkiTextureKey,
} from "@/lib/chikki-guides";
import { waLink } from "@/lib/phone";
import { productFallbackPhoto } from "@/lib/seo";

export interface PersonalizerProductSummary {
  slug: string;
  name: string;
  description: string;
  tastingNote?: string;
  imageUrl?: string;
  imageAlt?: string;
  packagingLabels: string[];
}

const TEXTURE_OPTIONS: Array<{ value: ChikkiTextureKey | "any"; label: string }> = [
  { value: "any", label: "Any texture" },
  { value: "crisp-nutty", label: "Crisp & nutty" },
  { value: "fine-seed", label: "Thin sesame snap" },
  { value: "rich-layered", label: "Rich dry fruit" },
  { value: "soft-chewy", label: "Soft & tender bite" },
  { value: "light-airy", label: "Light & airy crunch" },
];

export function ChikkiPersonalizer({
  products,
  whatsappNumber,
  initialLocation = "ahmedabad",
  initialType = "",
  initialTexture = "any",
  initialQuery = "",
  lockLocation = false,
}: {
  products: PersonalizerProductSummary[];
  whatsappNumber?: string | null;
  initialLocation?: string;
  initialType?: string;
  initialTexture?: ChikkiTextureKey | "any";
  initialQuery?: string;
  lockLocation?: boolean;
}) {
  const [locationSlug, setLocationSlug] = useState(
    getLocationGuide(initialLocation)?.slug ?? "ahmedabad",
  );
  const [typeSlug, setTypeSlug] = useState(
    initialType && getTypeGuide(initialType) ? initialType : "",
  );
  const [texture, setTexture] = useState<ChikkiTextureKey | "any">(initialTexture);
  const [nutFreeOnly, setNutFreeOnly] = useState(false);
  const [query, setQuery] = useState(initialQuery);

  const productBySlug = new Map(products.map((item) => [item.slug, item]));

  const activeLocation = getLocationGuide(locationSlug) ?? LOCATION_GUIDES[0];
  const activeType = typeSlug ? getTypeGuide(typeSlug) : undefined;

  const recommendations = recommendChikkis({
    locationSlug,
    typeSlug: typeSlug || undefined,
    texture,
    nutFreeOnly,
    query,
  }).filter((entry) => productBySlug.has(entry.profile.slug));

  const topPick = recommendations[0]?.profile;
  const enquiryParams = new URLSearchParams();
  if (topPick) enquiryParams.set("product", topPick.slug);
  if (activeLocation) enquiryParams.set("location", activeLocation.slug);
  if (activeType) enquiryParams.set("type", activeType.slug);
  const enquiryHref = `/contact?${enquiryParams.toString()}#enquiry`;

  const whatsappHref = whatsappNumber
    ? waLink(
        whatsappNumber,
        `Hello GH Chikkis! I am looking for chikki in ${activeLocation.name}${activeType ? ` for ${activeType.name}` : ""}${topPick ? ` (interested in ${topPick.name})` : ""}. Could you please share availability and prices?`,
      )
    : null;

  return (
    <div className="surface p-6 md:p-9">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="eyebrow">Personalized recommendation</p>
          <h2 className="display-m mt-3">Find the right chikki for your city &amp; taste</h2>
        </div>
        {(query || typeSlug || texture !== "any" || nutFreeOnly) && (
          <button
            type="button"
            onClick={() => {
              setTypeSlug("");
              setTexture("any");
              setNutFreeOnly(false);
              setQuery("");
            }}
            className="btn btn-quiet btn-sm"
          >
            Reset filters
          </button>
        )}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div>
          <label htmlFor="chikki-search" className="label">
            Search variety, ingredient or Gujarati name
          </label>
          <div className="flex">
            <span className="field-adorn text-ink-muted">
              <Search className="size-4" aria-hidden="true" />
            </span>
            <input
              id="chikki-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="e.g. sing, til, gud, dry fruit, mamra…"
              className="field"
            />
          </div>
        </div>

        <div>
          <label htmlFor="chikki-location" className="label">
            Where are you ordering from?
          </label>
          <div className="flex">
            <span className="field-adorn text-ink-muted">
              <MapPin className="size-4" aria-hidden="true" />
            </span>
            <select
              id="chikki-location"
              value={locationSlug}
              disabled={lockLocation}
              onChange={(event) => setLocationSlug(event.target.value)}
              className="field disabled:opacity-75"
            >
              {LOCATION_GUIDES.map((loc) => (
                <option key={loc.slug} value={loc.slug}>
                  {loc.name} ({loc.regionLabel})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="chikki-type" className="label">
            Occasion or chikki type
          </label>
          <div className="flex">
            <span className="field-adorn text-ink-muted">
              <Sparkles className="size-4" aria-hidden="true" />
            </span>
            <select
              id="chikki-type"
              value={typeSlug}
              onChange={(event) => setTypeSlug(event.target.value)}
              className="field"
            >
              <option value="">All types &amp; occasions</option>
              {TYPE_GUIDES.map((type) => (
                <option key={type.slug} value={type.slug}>
                  {type.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="meta mr-1 font-medium text-ink">Texture:</span>
        {TEXTURE_OPTIONS.map((option) => {
          const active = texture === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => setTexture(option.value)}
              className={
                active
                  ? "rounded-full border border-olive bg-olive px-3.5 py-1.5 text-[0.8125rem] font-semibold text-paper transition-colors"
                  : "rounded-full border border-line-strong bg-paper px-3.5 py-1.5 text-[0.8125rem] text-ink-soft transition-colors hover:border-ink hover:text-ink"
              }
            >
              {option.label}
            </button>
          );
        })}

        <button
          type="button"
          aria-pressed={nutFreeOnly}
          onClick={() => setNutFreeOnly((value) => !value)}
          className={
            nutFreeOnly
              ? "ml-auto rounded-full border border-terracotta bg-terracotta px-3.5 py-1.5 text-[0.8125rem] font-semibold text-paper transition-colors"
              : "ml-auto rounded-full border border-line-strong bg-paper px-3.5 py-1.5 text-[0.8125rem] text-ink-soft transition-colors hover:border-ink hover:text-ink"
          }
        >
          Nut-free recipe only
        </button>
      </div>

      <div className="mt-6 grid gap-4 rounded-2xl border border-line bg-paper p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:p-5">
        <div className="space-y-1">
          <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-olive">
            <Truck className="size-4 shrink-0" aria-hidden="true" />
            <span>
              {activeLocation.name}: {activeLocation.deliveryMethod}
            </span>
          </p>
          <p className="text-[0.875rem] leading-relaxed text-ink-soft">
            {activeLocation.climateStorageTip}{" "}
            {activeType ? `Recommended packaging: ${activeType.recommendedPackaging}.` : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href={enquiryHref} className="btn btn-solid btn-sm">
            Enquire for {activeLocation.shortName}
          </Link>
          {whatsappHref ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              WhatsApp
            </a>
          ) : null}
        </div>
      </div>

      {recommendations.length > 0 ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recommendations.map((entry, index) => {
            const product = productBySlug.get(entry.profile.slug);
            if (!product) return null;
            const photoSrc =
              product.imageUrl ?? productFallbackPhoto(product.slug) ?? "/products/groundnut-chikki.jpg";
            const photoAlt =
              product.imageAlt ?? `${product.name} (${entry.profile.gujaratiName}) — GH Chikkis`;
            const targetHref = `/chikki/in/${activeLocation.slug}/${product.slug}`;

            return (
              <Link
                key={product.slug}
                href={targetHref}
                className="lift group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper hover:border-line-strong"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
                  <Image
                    src={photoSrc}
                    alt={photoAlt}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 92vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  {index === 0 ? (
                    <span className="absolute top-3 left-3 rounded-full bg-olive px-3 py-1 text-[0.7rem] font-semibold tracking-wider text-paper uppercase shadow-xs">
                      Top Match
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {product.name}
                    </h3>
                    <span className="text-[0.8125rem] text-ink-muted">
                      {entry.profile.gujaratiName}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.8125rem] font-medium text-terracotta">
                    {entry.reasons.join(" · ")}
                  </p>
                  <p className="mt-2 line-clamp-2 text-[0.875rem] leading-relaxed text-ink-soft">
                    {product.tastingNote || product.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-line pt-3 text-[0.8125rem] text-ink-muted">
                    <span>{entry.profile.sweetnessLevel}</span>
                    <span className="font-semibold text-ink group-hover:text-terracotta">
                      View for {activeLocation.shortName} →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-line bg-paper p-8 text-center">
          <p className="display-s">No varieties matched that exact filter</p>
          <p className="mt-2 text-[0.9375rem] text-ink-soft">
            Note: Groundnut and Dry Fruit Chikkis contain peanuts or tree nuts. Try clearing
            your search or switching off Nut-free only to see all seven varieties.
          </p>
        </div>
      )}
    </div>
  );
}
