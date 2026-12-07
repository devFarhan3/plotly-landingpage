"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { useTranslations } from "next-intl";

type PlotStatus = "Paid" | "Awaiting" | "Available" | "Reserved";

interface PlotTile {
  id: string;
  size: string;
  status: PlotStatus;
  consumerNo: string;
  paidAmount: string;
  awaitingAmount: string;
  note: string;
}

const BLOCK_C_PLOTS: PlotTile[] = [
  { id: "C-01", size: "10 Marla · Corner", status: "Paid", consumerNo: "9042-408801", paidAmount: "PKR 5,200,000", awaitingAmount: "PKR 0", note: "All 12 installments bank-confirmed" },
  { id: "C-02", size: "10 Marla", status: "Paid", consumerNo: "9042-408802", paidAmount: "PKR 4,850,000", awaitingAmount: "PKR 0", note: "Possession ready · No dues" },
  { id: "C-03", size: "10 Marla", status: "Awaiting", consumerNo: "9042-408803", paidAmount: "PKR 3,600,000", awaitingAmount: "PKR 450,000", note: "Installment #9 voucher issued" },
  { id: "C-04", size: "10 Marla", status: "Available", consumerNo: "—", paidAmount: "PKR 0", awaitingAmount: "PKR 0", note: "Open for booking · Ready file" },
  { id: "C-05", size: "7 Marla", status: "Paid", consumerNo: "9042-408805", paidAmount: "PKR 3,400,000", awaitingAmount: "PKR 0", note: "Bank confirmed via HBL" },
  { id: "C-06", size: "7 Marla", status: "Awaiting", consumerNo: "9042-408806", paidAmount: "PKR 2,150,000", awaitingAmount: "PKR 320,000", note: "Development charge slip due" },
  { id: "C-07", size: "7 Marla", status: "Reserved", consumerNo: "9042-408807", paidAmount: "PKR 500,000", awaitingAmount: "PKR 250,000", note: "Token received · Dealer hold" },
  { id: "C-08", size: "7 Marla · Park", status: "Paid", consumerNo: "9042-408808", paidAmount: "PKR 3,750,000", awaitingAmount: "PKR 0", note: "Park-facing premium settled" },
  { id: "C-09", size: "5 Marla", status: "Available", consumerNo: "—", paidAmount: "PKR 0", awaitingAmount: "PKR 0", note: "Open for booking · Ready file" },
  { id: "C-10", size: "5 Marla", status: "Paid", consumerNo: "9042-408810", paidAmount: "PKR 2,400,000", awaitingAmount: "PKR 0", note: "Full payment settled" },
  { id: "C-11", size: "5 Marla", status: "Awaiting", consumerNo: "9042-408811", paidAmount: "PKR 1,800,000", awaitingAmount: "PKR 220,000", note: "Monthly voucher awaiting bank" },
  { id: "C-12", size: "5 Marla", status: "Paid", consumerNo: "9042-408812", paidAmount: "PKR 2,400,000", awaitingAmount: "PKR 0", note: "Bank confirmed · Receipt issued" },
  { id: "C-13", size: "10 Marla", status: "Reserved", consumerNo: "9042-408813", paidAmount: "PKR 750,000", awaitingAmount: "PKR 450,000", note: "Down payment voucher active" },
  { id: "C-14", size: "10 Marla · Corner", status: "Paid", consumerNo: "9042-408814", paidAmount: "PKR 4,850,000", awaitingAmount: "PKR 0", note: "Bank confirmed · Consumer 9042-408912" },
  { id: "C-15", size: "10 Marla", status: "Available", consumerNo: "—", paidAmount: "PKR 0", awaitingAmount: "PKR 0", note: "Open for booking · Ready file" },
  { id: "C-16", size: "10 Marla", status: "Awaiting", consumerNo: "9042-408816", paidAmount: "PKR 3,900,000", awaitingAmount: "PKR 470,500", note: "Possession fee voucher issued" },
];

const STATUS_TILE_STYLE: Record<PlotStatus, string> = {
  Paid: "bg-brand-500 text-bg border-brand-700 hover:bg-brand-700",
  Awaiting: "bg-accent text-brand-900 border-accent hover:bg-accent/90",
  Available: "bg-bg text-brand-900 border-line hover:border-brand-900",
  Reserved: "bg-brand-900 text-bg border-brand-900 hover:bg-brand-700",
};

const STATUS_BADGE_STYLE: Record<PlotStatus, string> = {
  Paid: "bg-paid-bg text-paid-fg",
  Awaiting: "bg-awaiting-bg text-awaiting-fg",
  Available: "bg-returned-bg text-returned-fg",
  Reserved: "bg-bg/15 text-bg",
};

interface PlotInventoryComparisonProps {
  onBookDemo: () => void;
}

export function PlotInventoryComparison({ onBookDemo }: PlotInventoryComparisonProps) {
  const t = useTranslations("PlotInventory");
  const [filter, setFilter] = useState<"All" | PlotStatus>("All");
  const [selectedId, setSelectedId] = useState<string>("C-14");

  const oldWayItems = t.raw("oldWayItems") as string[];
  const plotlyWayItems = t.raw("plotlyWayItems") as string[];
  const plotDetails = t.raw("plotDetails") as Record<string, { size: string; note: string }>;

  const visiblePlots =
    filter === "All" ? BLOCK_C_PLOTS : BLOCK_C_PLOTS.filter((p) => p.status === filter);
  const selectedPlot =
    BLOCK_C_PLOTS.find((p) => p.id === selectedId) ?? BLOCK_C_PLOTS[0];

  return (
    <section className="py-20 sm:py-24 bg-bg border-t border-line">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-6">
            <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
              {t("eyebrow")}
            </p>
            <h2 className="font-display-h2 mt-3 text-[32px] sm:text-[44px] text-brand-900">
              {t("title")}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-[16px] sm:text-[17px] text-muted leading-[1.6] max-w-xl lg:ms-auto">
              {t("subtitle")}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-[28px] border border-line bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display-h3 text-[20px] text-brand-900">
                  {t("gridTitle")}
                </h3>
                <p className="text-[13px] text-muted">
                  {t("gridSubtitle")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(["All", "Paid", "Awaiting", "Available", "Reserved"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors cursor-pointer ${
                      filter === tab
                        ? "bg-brand-900 text-bg"
                        : "bg-bg text-muted hover:text-brand-900"
                    }`}
                  >
                    {t(`filters.${tab}`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
              {visiblePlots.map((plot) => {
                const isSelected = plot.id === selectedPlot.id;
                return (
                  <button
                    key={plot.id}
                    type="button"
                    onClick={() => setSelectedId(plot.id)}
                    className={`rounded-xl border px-2 py-3 text-center transition-all cursor-pointer tabular-nums ${
                      STATUS_TILE_STYLE[plot.status]
                    } ${
                      isSelected
                        ? "ring-2 ring-brand-500 ring-offset-2 ring-offset-white scale-[1.03]"
                        : ""
                    }`}
                  >
                    <div className="text-[12px] font-semibold">
                      <bdi dir="ltr">{plot.id}</bdi>
                    </div>
                    <div className="mt-0.5 text-[10px] opacity-90">{t(`filters.${plot.status}`)}</div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t border-line pt-4 text-[12px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-brand-500" /> {t("legendPaid")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-accent" /> {t("legendAwaiting")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-bg border border-line" /> {t("legendAvailable")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-brand-900" /> {t("legendReserved")}
              </span>
            </div>
          </div>

          {/* Dark Plot Inspector Card */}
          <div className="lg:col-span-5 rounded-[28px] border border-brand-700 bg-brand-900 text-bg p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-300">
                  {t("inspectorTitle")}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    STATUS_BADGE_STYLE[selectedPlot.status]
                  }`}
                >
                  {t(`filters.${selectedPlot.status}`)}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4">
                <div className="font-display-h2 text-[32px] text-bg tabular-nums">
                  {t("plotPrefix")} <bdi dir="ltr">{selectedPlot.id}</bdi>
                </div>
                <div className="text-[13px] text-on-dark-muted">
                  <bdi dir="ltr">{plotDetails[selectedPlot.id]?.size ?? selectedPlot.size}</bdi>
                </div>
              </div>

              <div className="mt-5 space-y-3 rounded-2xl bg-brand-700/35 border border-bg/10 p-4 text-[14px] tabular-nums">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-on-dark-muted">{t("consumerNo")}</span>
                  <span className="font-semibold text-bg">
                    <bdi dir="ltr">{selectedPlot.consumerNo}</bdi>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-on-dark-muted">{t("bankConfirmedPaid")}</span>
                  <span className="font-semibold text-bg">
                    <bdi dir="ltr">{selectedPlot.paidAmount}</bdi>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-on-dark-muted">{t("awaitingVoucher")}</span>
                  <span className="font-semibold text-on-dark-muted">
                    <bdi dir="ltr">{selectedPlot.awaitingAmount}</bdi>
                  </span>
                </div>
              </div>

              <p className="mt-4 text-[13px] text-on-dark-muted leading-relaxed">
                {plotDetails[selectedPlot.id]?.note ?? selectedPlot.note}
              </p>
            </div>

            <button
              type="button"
              onClick={onBookDemo}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent hover:bg-accent/90 text-brand-900 h-11 px-5 text-[14px] font-semibold transition-colors cursor-pointer"
            >
              <span>{t("ctaButton")}</span>
              <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
            </button>
          </div>
        </div>

        {/* Before vs. With Plotly Comparison */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="rounded-[28px] border border-line bg-white p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                {t("beforeEyebrow")}
              </span>
              <span className="rounded-full bg-returned-bg px-3 py-1 text-[11px] font-semibold text-returned-fg">
                {t("beforeBadge")}
              </span>
            </div>
            <h3 className="font-display-h3 mt-3 text-[22px] text-brand-900">
              {t("beforeTitle")}
            </h3>
            <ul className="mt-5 space-y-3 border-t border-line pt-5 text-[14px] text-muted">
              {oldWayItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <XCircle className="h-4 w-4 text-failed-fg shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[28px] border border-brand-700 bg-brand-900 text-bg p-6 sm:p-8">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-300">
                {t("withEyebrow")}
              </span>
              <span className="rounded-full bg-brand-700 border border-bg/15 px-3 py-1 text-[11px] font-semibold text-bg">
                {t("withBadge")}
              </span>
            </div>
            <h3 className="font-display-h3 mt-3 text-[22px] text-bg">
              {t("withTitle")}
            </h3>
            <ul className="mt-5 space-y-3 border-t border-bg/15 pt-5 text-[14px] text-on-dark-muted">
              {plotlyWayItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
