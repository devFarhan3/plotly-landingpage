"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, Eye, ShieldCheck, UserCheck } from "lucide-react";
import { useTranslations } from "next-intl";

export interface TestimonialItem {
  id: string;
  name: string;
  designation: string;
  organization: string;
  quote: string;
  avatarUrl?: string;
  verified?: boolean;
}

/**
 * Genuine customer testimonials will populate here once supplied.
 * Intentionally empty to avoid displaying fabricated reviews.
 */
export const TESTIMONIALS: TestimonialItem[] = [];

interface TestimonialCardProps {
  item: TestimonialItem;
  verifiedLabel: string;
}

export function TestimonialCard({ item, verifiedLabel }: TestimonialCardProps) {
  const initials = item.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <article className="group rounded-[24px] border border-line bg-white p-6 sm:p-8 shadow-[0_6px_24px_rgba(2,41,74,0.04)] hover:border-brand-500/45 hover:shadow-[0_14px_36px_rgba(2,41,74,0.08)] transition-all duration-300 flex flex-col justify-between gap-6">
      <div className="space-y-4">
        {item.verified && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-paid-bg px-3 py-1 text-[11px] font-semibold text-paid-fg">
            <CheckCircle2 className="h-3.5 w-3.5 text-brand-500" />
            <span>{verifiedLabel}</span>
          </span>
        )}
        <blockquote className="text-[16px] text-text leading-[1.65]">
          “{item.quote}”
        </blockquote>
      </div>

      <div className="border-t border-line pt-4 flex items-center gap-3.5">
        {item.avatarUrl ? (
          <Image
            src={item.avatarUrl}
            alt={item.name}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover border border-line shrink-0"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paid-bg text-[13px] font-semibold text-paid-fg border border-line"
          >
            {initials}
          </div>
        )}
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

interface CapabilityItem {
  title: string;
  description: string;
}

const CAPABILITY_ICONS = [ShieldCheck, Eye, UserCheck];

export function TestimonialsSection() {
  const t = useTranslations("Testimonials");
  const capabilities = t.raw("capabilities") as CapabilityItem[];
  const hasTestimonials = TESTIMONIALS.length > 0;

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

        {hasTestimonials ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <TestimonialCard
                key={item.id}
                item={item}
                verifiedLabel={t("verifiedLabel")}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx] ?? ShieldCheck;
              return (
                <article
                  key={cap.title}
                  className="group rounded-[24px] border border-line bg-bg/55 p-6 sm:p-8 shadow-[0_6px_24px_rgba(2,41,74,0.03)] hover:bg-white hover:border-brand-500/40 hover:shadow-[0_14px_36px_rgba(2,41,74,0.08)] transition-all duration-300 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-paid-bg text-brand-500 border border-line group-hover:bg-brand-900 group-hover:text-bg transition-colors duration-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display-h3 mt-5 text-[21px] text-brand-900">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] text-muted leading-[1.65]">
                      {cap.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
