"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, FileText } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

gsap.registerPlugin(ScrollTrigger);

const PREVIEW_IMAGES = [
  "/images/scene-hero.jpg",
  "/images/scene-booking.jpg",
  "/images/scene-bank.jpg",
  "/images/scene-portal.jpg",
];

interface ModuleItem {
  code: string;
  name: string;
  category: string;
  summary: string;
  rule: string;
}

interface ReportItem {
  name: string;
  output: string;
  scope: string;
}

export function ModulesInteractiveIndex({ onBookDemo }: { onBookDemo: () => void }) {
  const locale = useLocale();
  const isRTL = locale === "ur";
  const t = useTranslations("Modules");
  const coreModules = t.raw("items") as ModuleItem[];
  const reportCatalog = t.raw("reports") as ReportItem[];

  const sectionRef = useRef<HTMLDivElement>(null);
  const floatCardRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const lastX = useRef(0);
  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);
  const rotTo = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".mod-row-line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0, transformOrigin: isRTL ? "right center" : "left center" },
          {
            scaleX: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      if (floatCardRef.current) {
        xTo.current = gsap.quickTo(floatCardRef.current, "x", { duration: 0.55, ease: "power3" });
        yTo.current = gsap.quickTo(floatCardRef.current, "y", { duration: 0.55, ease: "power3" });
        rotTo.current = gsap.quickTo(floatCardRef.current, "rotation", {
          duration: 0.4,
          ease: "power2.out",
        });
      }

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, [isRTL]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!sectionRef.current || !xTo.current || !yTo.current || !rotTo.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const vx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    const dir = isRTL ? -1 : 1;
    const tilt = Math.max(-10, Math.min(10, vx * 0.45)) + 2.4 * dir;

    xTo.current(isRTL ? x - 288 : x + 28);
    yTo.current(y - 110);
    rotTo.current(tilt);
  };

  return (
    <section
      id="modules"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIdx(null)}
      className="relative py-24 sm:py-32 bg-bg border-t border-line overflow-hidden"
    >
      {/* Floating Cursor-Tracking Preview Card (Desktop) */}
      <div
        ref={floatCardRef}
        aria-hidden="true"
        className={`pointer-events-none hidden lg:block absolute top-0 left-0 z-30 w-[260px] transition-opacity duration-300 ${
          hoveredIdx !== null ? "opacity-100 scale-100" : "opacity-0 scale-90"
        }`}
      >
        <div className="rounded-2xl border-2 border-white bg-brand-900 p-2.5 shadow-[0_32px_64px_-16px_rgba(27,21,83,0.45)]">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-brand-700">
            <img
              src={PREVIEW_IMAGES[(hoveredIdx ?? 0) % PREVIEW_IMAGES.length]}
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
          {hoveredIdx !== null && coreModules[hoveredIdx] && (
            <div className="mt-2.5 px-1.5 pb-1 text-bg">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-300">
                {coreModules[hoveredIdx].category}
              </div>
              <div className="mt-0.5 text-[13px] font-medium leading-snug">
                {coreModules[hoveredIdx].rule}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
              {t("eyebrow")}
            </p>
            <h2 className="font-display-h2 mt-3 text-[34px] sm:text-[46px] text-brand-900">
              {t("title")}
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p className="max-w-xl text-[17px] text-muted leading-[1.6]">
              {t("subtitle")}
            </p>
            <button
              type="button"
              onClick={onBookDemo}
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-brand-900 hover:bg-brand-700 text-bg px-5 py-3 text-[14px] font-semibold transition-colors cursor-pointer"
            >
              <span>{t("ctaButton")}</span>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </button>
          </div>
        </div>

        {/* Interactive Horizontal Index Rows */}
        <div className="relative">
          {coreModules.map((mod, idx) => {
            const active = hoveredIdx === idx;
            return (
              <div
                key={mod.code}
                onMouseEnter={() => setHoveredIdx(idx)}
                className="group relative py-6 sm:py-7 transition-colors"
              >
                <div className="mod-row-line absolute top-0 inset-x-0 h-px bg-line" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                  <div className="lg:col-span-5 flex items-center gap-4">
                    <span className="tabular-nums text-[13px] font-semibold text-brand-500">
                      <bdi dir="ltr">{mod.code}</bdi>
                    </span>
                    <h3
                      className={`font-display-h3 text-[24px] sm:text-[30px] transition-all duration-300 ${
                        active
                          ? "text-brand-900 translate-x-2 rtl:-translate-x-2"
                          : "text-brand-900/80"
                      }`}
                    >
                      {mod.name}
                    </h3>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-[15px] text-muted leading-relaxed">{mod.summary}</p>
                  </div>

                  <div className="lg:col-span-2 flex items-center justify-between lg:justify-end gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                        active
                          ? "border-brand-900 bg-brand-900 text-brand-300"
                          : "border-line bg-white text-muted"
                      }`}
                    >
                      {mod.category}
                    </span>
                    <ArrowRight
                      className={`h-5 w-5 text-brand-900 rtl:-scale-x-100 transition-transform duration-300 ${
                        active ? "-rotate-45 rtl:rotate-45 text-brand-500" : "opacity-45"
                      }`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
          <div className="mod-row-line h-px bg-line" />
        </div>

        {/* 14 Audit-Ready PDF Reports Bento Strip */}
        <div className="mt-20 rounded-[28px] border border-line bg-white p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-6">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
                {t("reportsEyebrow")}
              </p>
              <h3 className="font-display-h2 mt-2 text-[28px] sm:text-[34px] text-brand-900">
                {t("reportsTitle")}
              </h3>
            </div>
            <p className="text-[15px] text-muted max-w-md">
              {t("reportsSubtitle")}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {reportCatalog.map((rep) => (
              <div
                key={rep.name}
                className="rounded-2xl border border-line bg-bg/60 p-4 hover:bg-bg transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <FileText className="h-4 w-4 text-brand-500" />
                    <span className="rounded-full bg-paid-bg px-2 py-0.5 text-[11px] font-semibold text-paid-fg">
                      {rep.output}
                    </span>
                  </div>
                  <h4 className="mt-3 text-[15px] font-semibold text-brand-900 leading-snug">
                    {rep.name}
                  </h4>
                  <p className="mt-1.5 text-[13px] text-muted leading-relaxed">
                    {rep.scope}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
