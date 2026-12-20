import { readFile } from "node:fs/promises";
import path from "node:path";
import type { NextRequest } from "next/server";
import { ImageResponse } from "next/og";
import { brandLogoSrc } from "@/lib/brand";
import {
  getLocationGuide,
  getTypeGuide,
  getVarietyProfile,
} from "@/lib/chikki-guides";
import { BRAND_COUPLET, BRAND_NAME, BRAND_TAGLINE } from "@/lib/seo";

export const revalidate = 86400;

const PAPER = "#f6f1e6";
const INK = "#221d16";
const INK_SOFT = "#57503f";
const OLIVE = "#46512f";
const BRASS = "#8a6a2f";
const LINE = "#d9cdb4";

const MIME_BY_EXTENSION: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  svg: "image/svg+xml",
};

const ROOT = process.cwd();
const BRAND_DIR = path.join(ROOT, "public", "brand");

const PRODUCT_PHOTOS = new Set([
  "groundnut-chikki",
  "white-til-chikki",
  "black-til-chikki",
  "dry-fruit-chikki",
  "coconut-chikki",
  "mamra-chikki",
  "daliya-chikki",
]);

function resolveHeroPhotoPath(varietySlug?: string, typeSlug?: string): string {
  if (varietySlug && PRODUCT_PHOTOS.has(varietySlug)) {
    return path.join(ROOT, "public", "products", `${varietySlug}.jpg`);
  }
  if (typeSlug === "diwali-festive-gifting" || typeSlug === "corporate-gifting") {
    return path.join(ROOT, "public", "gifting", "royal-maroon-octagonal-box.jpg");
  }
  if (typeSlug === "wedding-favors") {
    return path.join(ROOT, "public", "gifting", "lotus-blush-box-ribbon.jpg");
  }
  return path.join(ROOT, "public", "products", "groundnut-chikki.jpg");
}

async function jpegDataUrl(absolute: string): Promise<string> {
  try {
    const buffer = await readFile(absolute);
    return `data:image/jpeg;base64,${buffer.toString("base64")}`;
  } catch {
    const fallback = await readFile(
      path.join(ROOT, "public", "products", "groundnut-chikki.jpg"),
    );
    return `data:image/jpeg;base64,${fallback.toString("base64")}`;
  }
}

/** The Owner's artwork is optional, so a missing file must not break previews. */
async function logoDataUrl(): Promise<string | null> {
  const src = brandLogoSrc();
  if (!src) return null;
  const fileName = src.slice("/brand/".length);
  const mime = MIME_BY_EXTENSION[fileName.slice(fileName.lastIndexOf(".") + 1).toLowerCase()];
  if (!mime) return null;
  try {
    const buffer = await readFile(path.join(BRAND_DIR, /* turbopackIgnore: true */ fileName));
    return `data:${mime};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const varietyParam = searchParams.get("variety")?.trim() ?? "";
  const locationParam = searchParams.get("location")?.trim() ?? "";
  const typeParam = searchParams.get("type")?.trim() ?? "";

  const variety = varietyParam ? getVarietyProfile(varietyParam) : undefined;
  const location = locationParam ? getLocationGuide(locationParam) : undefined;
  const typeGuide = typeParam ? getTypeGuide(typeParam) : undefined;

  const eyebrowText = location
    ? `HANDMADE CHIKKI · ${location.shortName.toUpperCase()}`
    : typeGuide
      ? `GH CHIKKIS · ${typeGuide.name.toUpperCase()}`
      : "HANDMADE CHIKKI · AHMEDABAD";

  const headlineText =
    variety && location
      ? `${variety.name} in ${location.shortName}`
      : variety
        ? variety.name
        : location
          ? `Best Chikki in ${location.shortName}`
          : typeGuide
            ? typeGuide.name
            : BRAND_TAGLINE;

  const sublineText =
    variety?.defaultTastingNote ||
    (location ? location.deliveryMethod : undefined) ||
    (typeGuide ? typeGuide.whyThisType : undefined) ||
    BRAND_COUPLET;

  const footerText = location
    ? `Pure jaggery & Amul cow ghee · ${location.regionLabel}`
    : "Pure jaggery & Amul cow ghee · Zero refined sugar · Bulk & festive gifting";

  const [fonts, photo, logo] = await Promise.all([
    Promise.all([
      readFile(path.join(ROOT, "src", "assets", "fonts", "NotoSans-Regular.ttf")),
      readFile(path.join(ROOT, "src", "assets", "fonts", "NotoSans-SemiBold.ttf")),
    ]),
    jpegDataUrl(
      resolveHeroPhotoPath(
        variety?.slug ?? location?.recommendedSlugs[0] ?? typeGuide?.recommendedSlugs[0],
        typeGuide?.slug,
      ),
    ),
    logoDataUrl(),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          fontFamily: "Noto",
          backgroundColor: PAPER,
          padding: 44,
          gap: 40,
        }}
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              color: BRASS,
              fontSize: 20,
              letterSpacing: 4,
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                backgroundColor: BRASS,
                transform: "rotate(45deg)",
              }}
            />
            {eyebrowText}
          </div>

          {logo && !variety && !location && !typeGuide ? (
            <div
              style={{
                display: "flex",
                marginTop: 8,
                width: 220,
                height: 250,
                alignItems: "center",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo}
                alt={BRAND_NAME}
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                marginTop: 28,
                fontSize: 32,
                fontWeight: 600,
                color: INK_SOFT,
              }}
            >
              {BRAND_NAME}
            </div>
          )}

          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: headlineText.length > 28 ? 42 : 52,
              fontWeight: 600,
              lineHeight: 1.12,
              color: variety || location || typeGuide ? INK : OLIVE,
            }}
          >
            {headlineText}
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontSize: 24,
              lineHeight: 1.4,
              color: INK_SOFT,
            }}
          >
            {sublineText.slice(0, 120)}
          </div>

          <div style={{ display: "flex", marginTop: "auto", paddingTop: 26 }}>
            <div style={{ width: "100%", height: 2, backgroundColor: LINE }} />
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontSize: 22,
              color: INK_SOFT,
              lineHeight: 1.4,
            }}
          >
            {footerText}
          </div>
        </div>

        <div
          style={{
            width: 400,
            display: "flex",
            borderRadius: 28,
            overflow: "hidden",
            border: `6px solid #fbf7ee`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo}
            alt=""
            width={400}
            height={542}
            style={{ objectFit: "cover" }}
          />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Noto", data: fonts[0], weight: 400 },
        { name: "Noto", data: fonts[1], weight: 600 },
      ],
    },
  );
}
