"use client";

import React from "react";
import { useTranslations } from "next-intl";

export interface TestimonialItem {
  id: string;
  name: string;
  designation: string;
  organization: string;
  quote: string;
  isSample?: boolean;
}

/**
 * PLACEHOLDER DATA FOR VISUAL TESTING ONLY:
 * All sample content below (and in messages/*.json -> Testimonials.items)
 * is fictional and must be replaced with approved, genuine customer
 * testimonials before production launch.
 */
export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "sample-1",
    name: "Ahmed Raza",
    designation: "Society Administrator",
    organization: "Demo Housing Society",
    quote:
      "Managing plot bookings and customer records becomes much easier when everything is organized in one place. Plotly gives our team a clearer view of daily operations.",
    isSample: true,
  },
  {
    id: "sample-2",
    name: "Usman Malik",
    designation: "Finance Manager",
    organization: "Sample Property Developers",
    quote:
      "Tracking installments and payment statuses is an important part of our daily work. Having confirmed and awaiting payments separated makes financial records easier to understand.",
    isSample: true,
  },
  {
    id: "sample-3",
    name: "Muhammad Hamza",
    designation: "Operations Manager",
    organization: "Sample Residential Society",
    quote:
      "From plot inventory to customer statements, having these tools together makes society management more organized and gives our team better operational visibility.",
    isSample: true,
  },
];

interface TestimonialCardProps {
  item: TestimonialItem;
  sampleLabel: string;
}

export function TestimonialCard({ item, sampleLabel }: TestimonialCardProps) {
  const initials = item.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <article className="group rounded-[24px] border border-line bg-bg/45 p-6 sm:p-8 shadow-[0_6px_24px_rgba(2,41,74,0.04)] hover:bg-white hover:border-brand-500/45 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(2,41,74,0.08)] transition-all duration-300 flex flex-col justify-between gap-6">
      <div className="space-y-4">
        {item.isSample !== false && (
          <span
            dir="ltr"
            className="inline-flex items-center rounded-full border border-line bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted"
          >
            {sampleLabel}
          </span>
        )}
        <blockquote className="text-[16px] text-text leading-[1.65]">
          “{item.quote}”
        </blockquote>
      </div>

      <div className="border-t border-line pt-4 flex items-center gap-3.5">
        <div
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paid-bg text-[13px] font-semibold text-paid-fg border border-line"
        >
          {initials}
        </div>
        <div className="min-w-0">
          <div className="text-[15px] font-semibold text-brand-900 truncate">
            {item.name}
          </div>
          <div className="text-[13px] text-muted truncate">
            {item.designation} · {item.organization}
          </div>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const t = useTranslations("Testimonials");
  const localizedItems = t.raw("items") as TestimonialItem[] | undefined;
  const items = localizedItems && localizedItems.length > 0 ? localizedItems : SAMPLE_TESTIMONIALS;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 sm:py-24 bg-white border-t border-line"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
              {t("eyebrow")}
            </p>
            <h2
              id="testimonials-heading"
              className="font-display-h2 mt-3 text-[32px] sm:text-[42px] text-brand-900"
            >
              {t("heading")}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[16px] text-muted leading-[1.6] max-w-xl lg:ms-auto">
              {t("supporting")}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <TestimonialCard
              key={item.id}
              item={{ ...item, isSample: true }}
              sampleLabel={t("sampleBadge")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
