import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site/page-header";
import { FaqList } from "@/components/site/faq-list";
import { JsonLd } from "@/components/site/json-ld";
import {
  contentFaqs,
  contentText,
  getPublishedContent,
} from "@/lib/content";
import { getReviewsSnapshot } from "@/lib/google-reviews";
import { getSettings } from "@/lib/settings";
import { pageMeta } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqSchema,
  organizationSchema,
} from "@/lib/structured-data";

export const metadata: Metadata = pageMeta({
  title: "FAQs",
  description:
    "Answers on ordering, prices, pure jaggery & cow ghee ingredients, seven varieties, delivery across Ahmedabad, Gujarat, India & worldwide, storage and payment.",
  path: "/faqs",
  keywords: [
    "GH Chikkis FAQ",
    "chikki storage shelf life",
    "pure jaggery chikki delivery India",
    "Ahmedabad kitchen visit chikki",
  ],
});

export default async function FaqsPage() {
  const [content, settings, reviews] = await Promise.all([
    getPublishedContent("faqs"),
    getSettings(),
    getReviewsSnapshot().catch(() => null),
  ]);
  const faqs = contentFaqs(content, "faqs");

  const faqNode = faqSchema(faqs);
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema({ business: settings.business, reviews }),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "FAQs", path: "/faqs" },
      ]),
      ...(faqNode ? [faqNode] : []),
    ],
  };

  return (
    <>
      <JsonLd data={schemaGraph} />

      <PageHeader
        title={contentText(content, "title")}
        intro={contentText(content, "intro")}
      />

      <section className="container-page py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <FaqList faqs={faqs} />

          <div className="surface mt-12 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center md:p-8">
            <div>
              <h2 className="display-s">Still have a question?</h2>
              <p className="mt-1 text-[0.9375rem] text-ink-soft">
                Ask us directly and we will be happy to help.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <Link href="/contact#enquiry" className="btn btn-solid">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
