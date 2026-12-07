"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Logo } from "./PlotlyLogo";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface NavbarProps {
  onOpenPortal: () => void;
  onBookDemo: () => void;
}

const SYSTEM_PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL || "https://portal.plotly.pk";

export function Navbar({ onOpenPortal, onBookDemo }: NavbarProps) {
  const t = useTranslations("Navbar");
  const [compact, setCompact] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navContainerRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { label: t("howItWorks"), href: "#workflow" },
    { label: t("modules"), href: "#modules" },
    { label: t("ledger"), href: "#ledger" },
    { label: t("pricing"), href: "#pricing" },
    { label: t("faq"), href: "#faq" },
  ];

  useEffect(() => {
    const onScroll = () => {
      setCompact(window.scrollY > 140);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setDrawerOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setDrawerOpen(false);
    if (href === "#top") {
      if (window.__plotlyLenis) {
        window.__plotlyLenis.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const el = document.querySelector(href);
    if (!el) return;
    if (window.__plotlyLenis) {
      window.__plotlyLenis.scrollTo(el as HTMLElement, { offset: -84 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div
        ref={navContainerRef}
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.24,0,0.14,1)] px-3 sm:px-6 lg:px-8 ${
          compact ? "pt-3 max-w-[1180px]" : "pt-4 max-w-[1360px]"
        }`}
      >
        <div
          className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-3 min-w-0 transition-all duration-500 ease-[cubic-bezier(0.24,0,0.14,1)] border ${
            compact
              ? "rounded-full bg-white/90 backdrop-blur-xl border-line shadow-[0_14px_40px_rgba(2,41,74,0.14)] px-3 sm:px-5 h-14"
              : "rounded-full bg-white/95 backdrop-blur-md border-line shadow-[0_4px_20px_rgba(2,41,74,0.06)] px-3 sm:px-6 h-14 sm:h-16"
          }`}
        >
          {/* Start: Plotly Logo */}
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, "#top")}
            aria-label={t("homeAria")}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-md shrink-0"
          >
            <Logo variant="light" size="sm" />
          </a>

          {/* Center: Always-accessible Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="whitespace-nowrap px-3.5 py-1.5 text-[14px] font-medium text-text/85 hover:text-brand-900 hover:bg-brand-900/5 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* End: Segmented Language Switcher (lg+ desktop only; mobile/tablet uses drawer) + Primary CTA + Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0">
            <div className="hidden lg:block">
              <LanguageSwitcher variant="light" />
            </div>

            <a
              href={SYSTEM_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-accent hover:bg-accent/90 text-brand-900 px-3 min-[400px]:ps-3.5 min-[400px]:pe-1.5 py-1.5 text-[12px] sm:text-[14px] font-semibold transition-all duration-200 shadow-[0_2px_10px_rgba(255,122,26,0.28)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <span className="relative overflow-hidden h-5 leading-5 whitespace-nowrap">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.24,0,0.14,1)] group-hover:-translate-y-full">
                  {t("systemPortal")}
                </span>
                <span
                  aria-hidden="true"
                  className="block transition-transform duration-500 ease-[cubic-bezier(0.24,0,0.14,1)] group-hover:-translate-y-full"
                >
                  {t("systemPortal")}
                </span>
              </span>
              <span className="hidden min-[400px]:flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-brand-900 text-bg transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? t("closeMenu") : t("openMenu")}
              className="lg:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-brand-900 hover:bg-white transition-colors cursor-pointer"
            >
              {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {drawerOpen && (
          <div className="pointer-events-auto mt-2.5 rounded-3xl border border-brand-700 bg-brand-900 p-5 text-bg shadow-2xl">
            <div className="flex items-center justify-between gap-4 mb-2">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-300">
                {t("navigation")}
              </div>
              <LanguageSwitcher variant="dark" />
            </div>
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-1.5" aria-label="Menu Drawer">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="px-3.5 py-2.5 text-[15px] font-medium text-bg/90 hover:bg-brand-700 hover:text-white rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={SYSTEM_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDrawerOpen(false)}
                className="w-full flex items-center justify-between rounded-2xl bg-accent px-4 py-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-brand-900 hover:bg-accent/90 transition-colors cursor-pointer"
              >
                <span>{t("openSystemPortal")}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onBookDemo();
                }}
                className="w-full flex items-center justify-between rounded-2xl border border-bg/20 bg-brand-700/60 px-4 py-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-bg hover:bg-brand-700 transition-colors cursor-pointer"
              >
                <span>{t("bookWalkthrough")}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
