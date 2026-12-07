"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale, useTranslations } from "next-intl";
import { ArrowDownRight, Compass, Layers } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_MEDIA = [
  { image: "/images/scene-hero.jpg", accent: "#0E5A9E" },
  { image: "/images/scene-booking.jpg", accent: "#FF7A1A" },
  { image: "/images/scene-bank.jpg", accent: "#0E5A9E" },
  { image: "/images/scene-portal.jpg", accent: "#FF7A1A" },
];

const CALLOUT_POS = [
  { x: "16%", y: "24%" },
  { x: "66%", y: "20%" },
  { x: "20%", y: "66%" },
  { x: "68%", y: "64%" },
];

interface ChapterCopy {
  id: string;
  step: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  tags: string[];
  metricLabel: string;
  metricValue: string;
  statusLabel: string;
  statusDetail: string;
}

export function ScrollWorldSection() {
  const locale = useLocale();
  const t = useTranslations("ScrollWorld");
  const chapters = t.raw("chapters") as ChapterCopy[];
  const calloutLabels = t.raw("callouts") as string[];

  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");

    const updateFlags = () => {
      setReducedMotion(mqMotion.matches);
      setIsDesktop(mqDesktop.matches);
    };
    updateFlags();

    mqMotion.addEventListener("change", updateFlags);
    mqDesktop.addEventListener("change", updateFlags);
    return () => {
      mqMotion.removeEventListener("change", updateFlags);
      mqDesktop.removeEventListener("change", updateFlags);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !isDesktop) return;

    const ctx = gsap.context(() => {
      const container = containerRef.current;
      if (!container) return;

      const panels = gsap.utils.toArray<HTMLElement>(".sw-scene-layer");
      const copyCards = gsap.utils.toArray<HTMLElement>(".sw-copy-panel");
      const calloutDots = gsap.utils.toArray<HTMLElement>(".sw-callout-dot");
      const total = panels.length;

      panels.forEach((panel, i) => {
        gsap.set(panel, {
          autoAlpha: i === 0 ? 1 : 0,
          scale: i === 0 ? 1 : 0.94,
          transformOrigin: "center center",
        });
      });

      copyCards.forEach((card, i) => {
        gsap.set(card, {
          autoAlpha: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 20,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.65,
          onUpdate: (self) => {
            const pct = Math.round(self.progress * 100);
            if (progressRailRef.current) {
              progressRailRef.current.style.height = `${pct}%`;
            }
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${Math.max(8, pct)}%`;
            }
            if (progressTextRef.current) {
              progressTextRef.current.textContent = `${pct}%`;
            }
            const idx = Math.min(total - 1, Math.floor(self.progress * total));
            if (idx !== activeIndexRef.current) {
              activeIndexRef.current = idx;
              setActiveIndex(idx);
            }
          },
        },
      });

      if (calloutDots.length) {
        tl.fromTo(
          calloutDots,
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.06, duration: 0.25, ease: "power2.out" },
          0.05
        );
      }

      panels.forEach((panel, i) => {
        const img = panel.querySelector("img");
        const startPos = i;

        if (img) {
          tl.fromTo(
            img,
            { scale: 1.0 },
            { scale: 1.08, duration: 0.88, ease: "none" },
            startPos
          );
        }

        if (i < total - 1) {
          const nextPanel = panels[i + 1];
          const currentCopy = copyCards[i];
          const nextCopy = copyCards[i + 1];

          tl.to(
            panel,
            {
              autoAlpha: 0,
              scale: 1.04,
              duration: 0.32,
              ease: "power1.inOut",
            },
            startPos + 0.7
          )
            .to(
              nextPanel,
              {
                autoAlpha: 1,
                scale: 1,
                duration: 0.38,
                ease: "power2.out",
              },
              startPos + 0.66
            )
            .to(
              currentCopy,
              { autoAlpha: 0, y: -18, duration: 0.22, ease: "power1.in" },
              startPos + 0.68
            )
            .to(
              nextCopy,
              { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" },
              startPos + 0.78
            );
        }
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, [locale, isDesktop, reducedMotion]);

  const jumpToChapter = (idx: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const absTop = rect.top + window.scrollY;
    const scrollable = container.offsetHeight - window.innerHeight;
    const targetY = absTop + (scrollable * idx) / Math.max(1, chapters.length - 1);

    if (window.__plotlyLenis) {
      window.__plotlyLenis.scrollTo(targetY, { duration: 1.1 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  /* Mobile, Tablet & Reduced Motion: Clean, zero-freeze vertical cards (no sticky scroll trap, no x-overflow) */
  if (reducedMotion || !isDesktop) {
    return (
      <section id="scroll-world" className="py-16 sm:py-20 bg-bg border-y border-line overflow-x-clip">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
              {t("eyebrowFallback")}
            </p>
            <h2 className="font-display-h2 mt-2.5 text-[28px] sm:text-[40px] text-brand-900">
              {t("titleFallback")}
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {chapters.map((ch, idx) => (
              <article
                key={ch.id}
                className="rounded-3xl border border-line bg-white overflow-hidden shadow-[0_10px_30px_rgba(2,41,74,0.06)] flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] w-full bg-brand-900 overflow-hidden">
                  <img
                    src={CHAPTER_MEDIA[idx]?.image || "/images/scene-hero.jpg"}
                    alt={ch.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-brand-900/90 border border-bg/20 px-3 py-1 text-[11px] font-semibold text-bg tabular-nums">
                      <bdi dir="ltr">{ch.step}</bdi> · {ch.label}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        ch.id === "operations" || ch.id === "portal"
                          ? "bg-paid-bg text-paid-fg"
                          : ch.id === "booking"
                          ? "bg-awaiting-bg text-awaiting-fg"
                          : "bg-brand-900 text-bg"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          ch.id === "operations" || ch.id === "portal"
                            ? "bg-brand-500"
                            : "bg-accent"
                        }`}
                      />
                      {ch.statusLabel}
                    </span>
                  </div>
                </div>
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-500">
                      {ch.eyebrow}
                    </span>
                    <h3 className="font-display-h3 mt-2 text-[22px] text-brand-900">{ch.title}</h3>
                    <p className="mt-2 text-[15px] text-muted leading-relaxed">{ch.body}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-line">
                    {ch.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line bg-bg px-2.5 py-1 text-[11px] font-medium text-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const activeChapter = chapters[activeIndex] ?? chapters[0];
  const activeMedia = CHAPTER_MEDIA[activeIndex] ?? CHAPTER_MEDIA[0];

  /* Desktop (lg+): Smooth sticky GSAP Scroll-World Fly-Through */
  return (
    <section
      id="scroll-world"
      ref={containerRef}
      aria-label={t("ariaLabel")}
      className="relative bg-bg border-y border-line"
      style={{ height: `${chapters.length * 100}vh` }}
    >
      <div
        ref={stageRef}
        className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between pt-24 pb-5 px-4 sm:px-6 lg:px-8"
      >
        <div className="pointer-events-none absolute inset-0 survey-grid opacity-80" />
        <div
          className="pointer-events-none absolute inset-0 transition-colors duration-700"
          style={{
            background:
              activeMedia.accent === "#FF7A1A"
                ? "radial-gradient(circle at 68% 44%, rgba(255,122,26,0.14), transparent 58%)"
                : "radial-gradient(circle at 68% 44%, rgba(14,90,158,0.14), transparent 58%)",
          }}
        />

        {/* Top Stage Bar */}
        <div className="relative z-20 mx-auto w-full max-w-[1360px] flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/92 backdrop-blur-sm px-3.5 py-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-900">
            <Compass className="h-3.5 w-3.5 text-brand-500" />
            <span>{t("stageTitle")}</span>
            <span className="text-line">|</span>
            <span className="tabular-nums text-brand-500">
              {t("scene")} <bdi dir="ltr">{activeChapter.step} / 0{chapters.length}</bdi>
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-line bg-white/92 backdrop-blur-sm px-4 py-1.5 text-[12px] font-medium text-muted">
            <Layers className="h-3.5 w-3.5 text-brand-700" />
            <span className="tabular-nums">
              {t("flight")} <bdi ref={progressTextRef} dir="ltr">0%</bdi>
            </span>
          </div>
        </div>

        {/* Main Split Stage */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] grid grid-cols-12 gap-10 items-center my-auto py-2">
          {/* Start Copy Column */}
          <div className="col-span-5 relative min-h-[290px] flex items-center">
            {chapters.map((ch, idx) => (
              <div
                key={ch.id}
                className="sw-copy-panel absolute inset-0 flex flex-col justify-center"
                aria-hidden={activeIndex !== idx}
              >
                <div className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
                  <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                  <span>
                    <bdi dir="ltr">{ch.step}</bdi> · {ch.eyebrow}
                  </span>
                </div>

                <h2 className="font-display-h2 mt-3 text-[38px] xl:text-[44px] text-brand-900">
                  {ch.title}
                </h2>

                <p className="mt-3.5 text-[17px] text-muted leading-[1.6]">
                  {ch.body}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {ch.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-white px-3 py-1 text-[12px] font-medium text-text"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* End Scrubbed Diorama Frame + Callout Markers */}
          <div className="col-span-7 relative flex items-center gap-4">
            <div className="relative aspect-[16/9] w-full rounded-[28px] border border-line bg-white p-3 shadow-[0_24px_70px_rgba(2,41,74,0.12)]">
              <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-brand-900">
                {chapters.map((ch, idx) => (
                  <div key={ch.id} className="sw-scene-layer absolute inset-0 will-change-transform">
                    <img
                      src={CHAPTER_MEDIA[idx]?.image || "/images/scene-hero.jpg"}
                      alt={ch.title}
                      className="h-full w-full object-cover will-change-transform"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/70 via-transparent to-transparent" />
                  </div>
                ))}

                {/* Architectural Callout Pins */}
                {CALLOUT_POS.map((pin, idx) => {
                  const highlighted = idx === activeIndex;
                  const label = calloutLabels[idx] ?? "";
                  return (
                    <div
                      key={label}
                      className="sw-callout-dot flex items-center gap-2 absolute pointer-events-none transition-all duration-300"
                      style={{ left: pin.x, top: pin.y }}
                    >
                      <span
                        className={`h-3.5 w-3.5 rounded-[4px] border transition-all duration-300 ${
                          highlighted
                            ? "bg-accent border-white scale-110 shadow-[0_0_0_4px_rgba(255,122,26,0.28)]"
                            : "bg-brand-900/65 border-white/50 backdrop-blur-sm"
                        }`}
                      />
                      <span
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold tracking-[0.03em] backdrop-blur-md border transition-all duration-300 ${
                          highlighted
                            ? "bg-brand-900/92 text-bg border-brand-300/60"
                            : "bg-white/80 text-text border-line/80 opacity-80"
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                  );
                })}

                {/* Bottom Telemetry + Status Chip */}
                <div className="absolute bottom-5 inset-x-5 flex flex-wrap items-end justify-between gap-3 pointer-events-none">
                  <div className="rounded-2xl border border-bg/20 bg-brand-900/88 backdrop-blur-md px-4 py-3 text-bg shadow-lg">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.09em] text-on-dark-muted">
                      {activeChapter.metricLabel}
                    </div>
                    <div className="mt-0.5 text-[22px] font-semibold tabular-nums">
                      {activeChapter.metricValue}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-line bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-lg flex items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
                        activeChapter.id === "operations" || activeChapter.id === "portal"
                          ? "bg-paid-bg text-paid-fg"
                          : activeChapter.id === "booking"
                          ? "bg-awaiting-bg text-awaiting-fg"
                          : "bg-brand-900 text-bg"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          activeChapter.id === "operations" || activeChapter.id === "portal"
                            ? "bg-brand-500"
                            : "bg-accent"
                        }`}
                      />
                      {activeChapter.statusLabel}
                    </span>
                    <span className="text-[13px] font-medium text-text tabular-nums">
                      {activeChapter.statusDetail}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical Diamond Progress Rail */}
            <div className="hidden xl:flex flex-col items-center justify-between h-64 py-2">
              <div className="relative h-full w-[2px] bg-line rounded-full">
                <div
                  ref={progressRailRef}
                  className="absolute top-0 start-0 w-full bg-accent rounded-full"
                  style={{ height: "0%" }}
                />
                {chapters.map((ch, idx) => {
                  const pct = (idx / Math.max(1, chapters.length - 1)) * 100;
                  const reached = idx <= activeIndex;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      aria-label={ch.label}
                      className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rotate-45 border transition-all cursor-pointer ${
                        reached
                          ? "bg-accent border-brand-900 scale-110"
                          : "bg-bg border-line"
                      }`}
                      style={{ top: `${pct}%` }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Route Rail */}
        <div className="relative z-20 mx-auto w-full max-w-[1360px]">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white/92 backdrop-blur-md p-2.5 px-4">
            <div className="flex items-center gap-1.5">
              {chapters.map((ch, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(idx)}
                    className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-brand-900 text-bg"
                        : "text-muted hover:bg-bg hover:text-brand-900"
                    }`}
                  >
                    <span
                      className={`tabular-nums text-[11px] font-semibold ${
                        isActive ? "text-brand-300" : "text-brand-500"
                      }`}
                    >
                      <bdi dir="ltr">{ch.step}</bdi>
                    </span>
                    <span>{ch.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-[12px] font-medium text-muted">
              <div className="w-28 h-1.5 rounded-full bg-returned-bg overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full bg-brand-500"
                  style={{ width: "8%" }}
                />
              </div>
              <span className="inline-flex items-center gap-1">
                {t("keepScrolling")} <ArrowDownRight className="h-3.5 w-3.5 text-brand-500 rtl:-scale-x-100" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
