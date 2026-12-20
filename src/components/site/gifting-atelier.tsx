"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, MessageCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { waLink } from "@/lib/phone";

export interface SimpleChikkiVariety {
  id: string;
  name: string;
}

export const CHIKKI_VARIETIES: SimpleChikkiVariety[] = [
  { id: "groundnut", name: "Groundnut Chikki" },
  { id: "dry-fruit", name: "Dry Fruit Chikki" },
  { id: "black-til", name: "Black Til Chikki" },
  { id: "white-til", name: "White Til Chikki" },
  { id: "coconut", name: "Coconut Chikki" },
  { id: "daliya", name: "Daliya Chikki" },
  { id: "mamra", name: "Mamra Chikki" },
];

export const OCCASIONS = [
  "Corporate Milestones & Client Gifts",
  "Weddings & Invitations",
  "Diwali & Festive Traditions",
  "Private Celebrations & Favours",
  "Other",
] as const;

export function GiftingAtelier({
  whatsappNumber,
}: {
  whatsappNumber?: string | null;
}) {
  const [selectedVarieties, setSelectedVarieties] = useState<string[]>(
    CHIKKI_VARIETIES.map((v) => v.id),
  );
  const [selectedOccasion, setSelectedOccasion] = useState<string>(OCCASIONS[0]);
  const [numBoxes, setNumBoxes] = useState<string>("");
  const [quantityKg, setQuantityKg] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const handleToggleVariety = (varietyId: string) => {
    setError("");
    setSelectedVarieties((prev) => {
      if (prev.includes(varietyId)) {
        if (prev.length <= 1) return prev;
        return prev.filter((id) => id !== varietyId);
      }
      return [...prev, varietyId];
    });
  };

  const chosenVarieties = CHIKKI_VARIETIES.filter((v) =>
    selectedVarieties.includes(v.id),
  );

  const parsedBoxes = Number(numBoxes);
  const parsedKg = Number(quantityKg);
  const hasValidBoxes = numBoxes.trim() !== "" && Number.isFinite(parsedBoxes) && parsedBoxes > 0;
  const hasValidKg = quantityKg.trim() !== "" && Number.isFinite(parsedKg) && parsedKg > 0;
  const hasValidQuantity = hasValidBoxes || hasValidKg;

  const quantityParts: string[] = [];
  if (hasValidBoxes) quantityParts.push(`${parsedBoxes} boxes`);
  if (hasValidKg) quantityParts.push(`${parsedKg} kg`);
  const quantitySummary = quantityParts.length > 0 ? quantityParts.join(" / ") : "Not specified";

  const formattedBrief = `Hello GH Chikkis! I would like to enquire about a gifting order:

• Chikki Varieties (${chosenVarieties.length}): ${chosenVarieties.map((v) => v.name).join(", ")}
• Occasion: ${selectedOccasion}
• Quantity: ${quantitySummary}

Please share availability, turnaround time, and a quote.`;

  const whatsappHref = whatsappNumber
    ? waLink(whatsappNumber, formattedBrief)
    : null;

  const validate = (): boolean => {
    if (chosenVarieties.length === 0) {
      setError("Please select at least one chikki variety.");
      return false;
    }
    if (!hasValidQuantity) {
      setError("Please enter Number of Boxes or Quantity (in kg).");
      return false;
    }
    setError("");
    return true;
  };

  const handleCopyBrief = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setError("Could not copy automatically. Please use WhatsApp or the enquiry form.");
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validate()) {
      e.preventDefault();
    }
  };

  return (
    <section
      id="gifting-form"
      className="container-page py-14 md:py-20 scroll-mt-12"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="display-m text-balance">
            Gifting Enquiry Form
          </h2>
          <p className="mt-3 text-[0.9375rem] text-ink-soft leading-relaxed">
            Select your chikki varieties, occasion, and required quantity. We will share availability and a quote directly.
          </p>
        </div>

        <div className="space-y-6">
          {/* Step 1 — Select Chikki Varieties */}
          <div className="rounded-3xl border border-line-strong/80 bg-paper-raised p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="text-[0.75rem] font-bold uppercase tracking-widest text-olive">
                Step 1 — Select Chikki Varieties
              </span>
              <span className="text-[0.75rem] font-semibold text-olive">
                {chosenVarieties.length} selected
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {CHIKKI_VARIETIES.map((v) => {
                const isChecked = selectedVarieties.includes(v.id);
                return (
                  <button
                    key={v.id}
                    type="button"
                    aria-pressed={isChecked}
                    onClick={() => handleToggleVariety(v.id)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.875rem] font-medium transition-all cursor-pointer",
                      isChecked
                        ? "bg-olive text-paper font-semibold shadow-2xs"
                        : "border border-line bg-paper text-ink-soft hover:border-line-strong hover:text-ink",
                    )}
                  >
                    <span>{v.name}</span>
                    {isChecked ? <Check className="size-3.5 stroke-[3]" /> : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 — Select Occasion */}
          <div className="rounded-3xl border border-line-strong/80 bg-paper-raised p-6 sm:p-8 shadow-xs">
            <div className="mb-4">
              <span className="text-[0.75rem] font-bold uppercase tracking-widest text-olive">
                Step 2 — Select Occasion
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {OCCASIONS.map((occ) => {
                const isSelected = occ === selectedOccasion;
                return (
                  <button
                    key={occ}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedOccasion(occ);
                      setError("");
                    }}
                    className={cn(
                      "rounded-full px-4 py-2 text-[0.875rem] font-medium transition-all cursor-pointer",
                      isSelected
                        ? "bg-olive text-paper shadow-2xs font-semibold"
                        : "border border-line bg-paper text-ink-soft hover:border-line-strong hover:text-ink",
                    )}
                  >
                    {occ}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3 — Enter Quantity */}
          <div className="rounded-3xl border border-line-strong/80 bg-paper-raised p-6 sm:p-8 shadow-xs">
            <div className="mb-4">
              <span className="text-[0.75rem] font-bold uppercase tracking-widest text-olive">
                Step 3 — Enter Quantity
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="gifting-boxes"
                  className="block text-[0.875rem] font-medium text-ink mb-2"
                >
                  Number of Boxes
                </label>
                <input
                  id="gifting-boxes"
                  name="numberOfBoxes"
                  type="number"
                  min={1}
                  step={1}
                  inputMode="numeric"
                  placeholder="Enter number of boxes"
                  value={numBoxes}
                  onChange={(e) => {
                    setNumBoxes(e.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-[0.9375rem] text-ink placeholder:text-ink-muted focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
                />
              </div>

              <div>
                <label
                  htmlFor="gifting-kg"
                  className="block text-[0.875rem] font-medium text-ink mb-2"
                >
                  Quantity (in kg)
                </label>
                <input
                  id="gifting-kg"
                  name="quantityKg"
                  type="number"
                  min={0.5}
                  step={0.5}
                  inputMode="decimal"
                  placeholder="Enter quantity in kg"
                  value={quantityKg}
                  onChange={(e) => {
                    setQuantityKg(e.target.value);
                    setError("");
                  }}
                  className="w-full rounded-xl border border-line-strong bg-paper px-4 py-3 text-[0.9375rem] text-ink placeholder:text-ink-muted focus:border-olive focus:outline-none focus:ring-2 focus:ring-olive/20"
                />
              </div>
            </div>
          </div>

          {error ? (
            <p
              role="alert"
              className="rounded-xl border border-terracotta/40 bg-terracotta/10 px-4 py-3 text-[0.875rem] font-medium text-terracotta"
            >
              {error}
            </p>
          ) : null}

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-olive px-6 py-3.5 text-[0.9375rem] font-semibold text-paper shadow-xs hover:bg-olive-deep transition-all cursor-pointer"
              >
                <MessageCircle className="size-4" />
                <span>Send Enquiry on WhatsApp</span>
              </a>
            ) : null}

            <Link
              href="/contact#enquiry"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-paper-raised px-6 py-3.5 text-[0.9375rem] font-semibold text-ink hover:bg-paper-deep transition-all"
            >
              <span>Website Enquiry</span>
            </Link>

            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong bg-paper-raised px-5 py-3.5 text-[0.9375rem] font-semibold text-ink hover:bg-paper-deep transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="size-4 text-olive" />
                  <span className="text-olive">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="size-4 text-ink-muted" />
                  <span>Copy Brief</span>
                </>
              )}
            </button>
          </div>

          <p className="text-center text-[0.8125rem] text-ink-muted leading-relaxed">
            Lead times and delivery options depend on your order size and date. We&apos;ll confirm what&apos;s possible before you commit.
          </p>
        </div>
      </div>
    </section>
  );
}
