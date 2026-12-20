import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { ProcessFilm } from "@/components/site/process-film";
import { JsonLd } from "@/components/site/json-ld";
import {
  contentSteps,
  contentText,
  getPublishedContent,
} from "@/lib/content";
import { getReviewsSnapshot } from "@/lib/google-reviews";
import { getSettings } from "@/lib/settings";
import { pageMeta } from "@/lib/seo";
import { processGraph } from "@/lib/structured-data";

export const metadata: Metadata = pageMeta({
  title: "Handmade Process",
  description:
    "How pure jaggery and Amul cow ghee chikki is made by hand in Ahmedabad: cooking, pouring, rolling thin, cutting warm and hand-packing.",
  path: "/process",
  imageSrc: "/process/cook-poster.webp",
  imageAlt: "Cooking pure jaggery and ghee chikki by hand at GH Chikkis Ahmedabad",
  keywords: [
    "how handmade chikki is made",
    "jaggery chikki process Ahmedabad",
    "thin rolled chikki craft",
  ],
});

export default async function ProcessPage() {
  const [content, settings, reviews] = await Promise.all([
    getPublishedContent("process"),
    getSettings(),
    getReviewsSnapshot().catch(() => null),
  ]);
  const steps = contentSteps(content, "steps");

  return (
    <>
      <JsonLd
        data={processGraph({
          steps,
          business: settings.business,
          reviews,
        })}
      />

      <PageHeader
        eyebrow={contentText(content, "eyebrow")}
        title={contentText(content, "title")}
        intro={contentText(content, "intro")}
      />

      <section className="py-14 md:py-20">
        <ProcessFilm steps={steps} />

        <div className="container-page mt-10">
          <div className="mx-auto max-w-3xl">
            <p className="surface p-6 text-[0.9375rem] leading-relaxed text-ink-soft md:p-8">
              {contentText(content, "closing")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/collection" className="btn btn-solid">
                See the varieties
              </Link>
              <Link href="/contact#enquiry" className="btn btn-quiet">
                Ask about the process
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
