"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useLocale, useTranslations } from "next-intl";

export function Preloader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const locale = useLocale();
  const t = useTranslations("Preloader");
  const isRTL = locale === "ur";

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDone(true);
      return;
    }

    const dir = isRTL ? -1 : 1;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setDone(true),
      });

      tl.from(".pl-piece-1", { x: -24 * dir, y: -16, opacity: 0, duration: 0.42, ease: "power3.out" }, 0)
        .from(".pl-piece-2", { x: 22 * dir, y: -14, opacity: 0, duration: 0.42, ease: "power3.out" }, 0.05)
        .from(".pl-piece-3", { x: 18 * dir, y: 18, opacity: 0, duration: 0.42, ease: "power3.out" }, 0.1)
        .from(".pl-wordmark", { y: 14, opacity: 0, duration: 0.35, ease: "power3.out" }, 0.14)
        .from(".pl-sub", { y: 10, opacity: 0, duration: 0.3, ease: "power2.out" }, 0.22)
        .to(".pl-center", { opacity: 0, y: -12, duration: 0.28, ease: "power2.in" }, 0.65)
        .to(
          ".pl-col",
          {
            yPercent: -105,
            duration: 0.62,
            stagger: { each: 0.055, from: isRTL ? "end" : "start" },
            ease: "power4.inOut",
          },
          0.72
        );
    }, rootRef);

    return () => ctx.revert();
  }, [isRTL]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[200] pointer-events-none flex overflow-hidden"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="pl-col flex-1 h-full bg-brand-900 border-e border-bg/12 last:border-e-0"
        />
      ))}

      <div className="pl-center absolute inset-0 flex flex-col items-center justify-center px-6">
        <div dir="ltr" className="flex items-center gap-3.5">
          <svg
            width="36"
            height="54"
            viewBox="10 3 28 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect className="pl-piece-1" x="11.5" y="4.5" width="11" height="11" rx="2.6" fill="#F5F3FF" />
            <rect className="pl-piece-1" x="11.5" y="18.5" width="11" height="11" rx="2.6" fill="#F5F3FF" />
            <rect className="pl-piece-1" x="11.5" y="32.5" width="11" height="11" rx="2.6" fill="#F5F3FF" />
            <rect className="pl-piece-2" x="25.5" y="4.5" width="11" height="11" rx="2.6" fill="#F5F3FF" />
            <rect className="pl-piece-3" x="25.5" y="18.5" width="11" height="11" rx="2.6" fill="#FF7A1A" />
          </svg>
          <span className="pl-wordmark plotly-wordmark font-[family-name:var(--font-bricolage)] text-[36px] font-semibold tracking-[-0.045em] text-bg">
            Plotly
          </span>
        </div>
        <p className="pl-sub mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-on-dark-muted text-center">
          {t("tagline")}
        </p>
      </div>
    </div>
  );
}
