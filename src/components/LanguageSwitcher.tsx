"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

interface LanguageSwitcherProps {
  variant?: "light" | "dark";
  className?: string;
}

export function LanguageSwitcher({
  variant = "light",
  className = "",
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const t = useTranslations("LanguageSwitcher");
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (targetLocale: "en" | "ur") => {
    if (targetLocale === locale) return;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    router.replace(`${pathname}${hash}`, { locale: targetLocale });
  };

  const containerCls =
    variant === "dark"
      ? "border-bg/15 bg-brand-900/60"
      : "border-line bg-bg";

  const activeCls =
    variant === "dark"
      ? "bg-brand-700 text-bg shadow-xs"
      : "bg-white text-brand-900 shadow-xs";

  const inactiveCls =
    variant === "dark"
      ? "text-on-dark-muted hover:text-bg"
      : "text-muted hover:text-brand-900";

  return (
    <div
      role="group"
      aria-label={t("ariaLabel")}
      className={`inline-flex items-center rounded-full border p-0.5 text-[12px] font-semibold ${containerCls} ${className}`}
    >
      <button
        type="button"
        onClick={() => switchLocale("en")}
        aria-pressed={locale === "en"}
        lang="en"
        dir="ltr"
        className={`cursor-pointer rounded-full px-2.5 py-1 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
          locale === "en" ? activeCls : inactiveCls
        }`}
      >
        {t("en")}
      </button>
      <button
        type="button"
        onClick={() => switchLocale("ur")}
        aria-pressed={locale === "ur"}
        lang="ur"
        dir="rtl"
        className={`cursor-pointer rounded-full px-2.5 py-1 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
          locale === "ur" ? activeCls : inactiveCls
        }`}
      >
        {t("ur")}
      </button>
    </div>
  );
}
