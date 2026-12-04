"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, ArrowRight, ArrowUpRight, Building2, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import { Logo } from "./PlotlyLogo";

export type ModalMode = "portal" | "demo";

interface DemoModalProps {
  open: boolean;
  initialMode?: ModalMode;
  onClose: () => void;
}

const PORTAL_BASE_URL = process.env.NEXT_PUBLIC_PORTAL_URL || "https://portal.plotly.pk";

export function DemoModal({ open, initialMode = "portal", onClose }: DemoModalProps) {
  const t = useTranslations("DemoModal");
  const plotOptions = t.raw("plotOptions") as string[];

  const [mode, setMode] = useState<ModalMode>(initialMode);
  const [submitted, setSubmitted] = useState(false);
  const [societyCode, setSocietyCode] = useState("");
  const [societyName, setSocietyName] = useState("");
  const [phone, setPhone] = useState("");
  const [plots, setPlots] = useState(plotOptions[1] ?? "250 – 1,000 plots");

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setSubmitted(false);
    }
  }, [open, initialMode]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setSocietyName("");
    setPhone("");
    setSocietyCode("");
    onClose();
  };

  const cleanSlug = societyCode
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "");
  const adminUrl = cleanSlug ? `${PORTAL_BASE_URL}/${cleanSlug}/login` : `${PORTAL_BASE_URL}/login`;
  const customerUrl = cleanSlug
    ? `${PORTAL_BASE_URL}/${cleanSlug}/customer-portal`
    : `${PORTAL_BASE_URL}/customer-portal`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-900/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-[28px] border border-line bg-bg p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <Logo variant="light" size="sm" />
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={t("closeLabel")}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-brand-900 hover:bg-brand-900 hover:text-bg transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex items-center">
          <div className="inline-flex rounded-full border border-line bg-white p-1 shadow-[0_1px_4px_rgba(27,21,83,0.05)]">
            <button
              type="button"
              onClick={() => {
                setMode("portal");
                setSubmitted(false);
              }}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === "portal"
                  ? "bg-brand-900 text-bg"
                  : "text-muted hover:text-brand-900"
              }`}
            >
              {t("tabPortal")}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("demo");
                setSubmitted(false);
              }}
              className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === "demo"
                  ? "bg-brand-900 text-bg"
                  : "text-muted hover:text-brand-900"
              }`}
            >
              {t("tabDemo")}
            </button>
          </div>
        </div>

        {mode === "portal" ? (
          <div className="mt-5 space-y-4">
            <div>
              <h2 id="portal-modal-title" className="font-display-h2 text-[28px] text-brand-900">
                {t("portalTitle")}
              </h2>
              <p className="mt-1.5 text-[15px] text-muted">
                {t("portalSubtitle")}
              </p>
            </div>

            <div>
              <label htmlFor="modal-workspace-code" className="block text-[13px] font-semibold text-text mb-1.5">
                {t("workspaceCodeLabel")}
              </label>
              <input
                id="modal-workspace-code"
                name="workspaceCode"
                type="text"
                dir="ltr"
                value={societyCode}
                onChange={(e) => setSocietyCode(e.target.value)}
                placeholder={t("workspaceCodePlaceholder")}
                className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-text placeholder:text-muted/70 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <a
                href={adminUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-brand-900 bg-brand-900 p-4 text-bg hover:bg-brand-700 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <Building2 className="h-5 w-5 text-brand-300 group-hover:text-bg" />
                  <ArrowUpRight className="h-4 w-4 text-brand-300 group-hover:text-bg rtl:-scale-x-100 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <div className="text-[15px] font-semibold">{t("staffPortalTitle")}</div>
                  <div className="mt-0.5 text-[12px] text-on-dark-muted">
                    {t("staffPortalSubtitle")}
                  </div>
                </div>
              </a>

              <a
                href={customerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-line bg-white p-4 text-text hover:border-brand-500 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  <Smartphone className="h-5 w-5 text-brand-500" />
                  <ArrowUpRight className="h-4 w-4 text-brand-900 rtl:-scale-x-100 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <div className="text-[15px] font-semibold text-brand-900">{t("customerPortalTitle")}</div>
                  <div className="mt-0.5 text-[12px] text-muted">
                    {t("customerPortalSubtitle")}
                  </div>
                </div>
              </a>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-line text-[13px] text-muted">
              <span>{t("setupPrompt")}</span>
              <button
                type="button"
                onClick={() => setMode("demo")}
                className="inline-flex items-center gap-1 font-semibold text-brand-500 hover:text-brand-700 hover:underline cursor-pointer"
              >
                <span>{t("requestSetup")}</span>
                <ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
              </button>
            </div>
          </div>
        ) : !submitted ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <h2 id="portal-modal-title" className="font-display-h2 text-[28px] text-brand-900">
                {t("demoTitle")}
              </h2>
              <p className="mt-1.5 text-[15px] text-muted">
                {t("demoSubtitle")}
              </p>
            </div>

            <div>
              <label htmlFor="modal-society-name" className="block text-[13px] font-semibold text-text mb-1.5">
                {t("societyNameLabel")}
              </label>
              <input
                id="modal-society-name"
                name="societyName"
                type="text"
                required
                value={societyName}
                onChange={(e) => setSocietyName(e.target.value)}
                placeholder={t("societyNamePlaceholder")}
                className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-text placeholder:text-muted/70 focus:outline-none focus:border-brand-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="modal-phone" className="block text-[13px] font-semibold text-text mb-1.5">
                  {t("phoneLabel")}
                </label>
                <input
                  id="modal-phone"
                  name="phone"
                  type="tel"
                  dir="ltr"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t("phonePlaceholder")}
                  className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-text tabular-nums placeholder:text-muted/70 focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label htmlFor="modal-plots" className="block text-[13px] font-semibold text-text mb-1.5">
                  {t("totalPlotsLabel")}
                </label>
                <select
                  id="modal-plots"
                  name="plots"
                  value={plots}
                  onChange={(e) => setPlots(e.target.value)}
                  className="w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-text focus:outline-none focus:border-brand-500"
                >
                  {plotOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent/90 text-brand-900 h-12 px-6 text-[15px] font-semibold transition-colors cursor-pointer"
            >
              <span>{t("submitDemo")}</span>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </button>
            <p className="text-[12px] text-muted text-center">
              {t("footerNote")}
            </p>
          </form>
        ) : (
          <div className="mt-5 rounded-2xl border border-line bg-white p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-paid-bg text-paid-fg">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="font-display-h3 mt-4 text-[22px] text-brand-900">
              {t("successTitle")}
            </h3>
            <p className="mt-2 text-[15px] text-muted">
              {t("successBodyPrefix")}{" "}
              <strong>{societyName || t("successBodyFallback")}</strong> ({plots}).{" "}
              {t("successBodySuffix")}{" "}
              <bdi dir="ltr" className="tabular-nums font-medium">
                {phone}
              </bdi>
              .
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 rounded-full bg-brand-900 text-bg px-6 py-2.5 text-[14px] font-semibold hover:bg-brand-700 transition-colors cursor-pointer"
            >
              {t("backButton")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
