"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import { KeyPStamp } from "./PlotlyLogo";
import {
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Receipt,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";

type TabMode = "overview" | "bookings" | "operations" | "portal";

interface OverviewRow {
  project: string;
  block: string;
  sizes: string;
  booked: string;
  available: string;
}

interface BookingRow {
  entry: string;
  voucher: string;
  date: string;
  amount: string;
  status: "Paid" | "Awaiting";
}

interface PortalReportItem {
  name: string;
  tag: string;
}

export function InteractiveLedgerPreview() {
  const t = useTranslations("Ledger.preview");
  const [tab, setTab] = useState<TabMode>("overview");

  const overviewRows = t.raw("overview.rows") as OverviewRow[];
  const bookingRows = t.raw("bookings.rows") as BookingRow[];
  const reportItems = t.raw("portal.reportItems") as PortalReportItem[];

  return (
    <div className="rounded-[28px] border border-bg/15 bg-brand-700/35 backdrop-blur-md p-4 sm:p-6 shadow-2xl">
      {/* Top Workspace Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-brand-900/90 border border-bg/10 px-4 py-2.5 mb-4 text-[11px] font-medium uppercase tracking-[0.08em] text-on-dark-muted">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand-500" />
          <span>{t("workspaceTitle")}</span>
        </div>
        <div className="flex items-center gap-4 text-on-dark-muted">
          <span>{t("multiProject")}</span>
          <span className="text-brand-300 font-semibold">{t("roleBased")}</span>
        </div>
      </div>

      {/* Top Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-bg/15 pb-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.09em] text-brand-300">
            {t("eyebrow")}
          </p>
          <p className="mt-0.5 text-[14px] text-on-dark-muted">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap w-full sm:w-auto rounded-2xl sm:rounded-full bg-brand-900 p-1.5 sm:p-1 border border-bg/15 gap-1 sm:gap-0.5">
          {[
            { id: "overview", label: t("tabs.overview") },
            { id: "bookings", label: t("tabs.bookings") },
            { id: "operations", label: t("tabs.operations") },
            { id: "portal", label: t("tabs.portal") },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as TabMode)}
              className={`rounded-xl sm:rounded-full px-3 sm:px-3.5 py-2 sm:py-1.5 text-[12px] sm:text-[13px] font-medium text-center transition-colors cursor-pointer ${
                tab === item.id
                  ? "bg-accent text-brand-900 font-semibold"
                  : "text-on-dark-muted hover:text-bg"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {tab === "overview" && (
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
            <div className="rounded-2xl bg-brand-900/85 border border-bg/10 p-4">
              <div className="text-[12px] text-on-dark-muted">{t("overview.kpi1Label")}</div>
              <div className="mt-1 text-[22px] font-semibold text-bg">{t("overview.kpi1Value")}</div>
              <div className="mt-1 text-[11px] text-brand-300 font-medium">{t("overview.kpi1Sub")}</div>
            </div>
            <div className="rounded-2xl bg-brand-900/85 border border-bg/10 p-4">
              <div className="text-[12px] text-on-dark-muted">{t("overview.kpi2Label")}</div>
              <div className="mt-1 text-[22px] font-semibold text-bg">
                <bdi dir="ltr">{t("overview.kpi2Value")}</bdi>
              </div>
              <div className="mt-1 text-[11px] text-on-dark-muted">{t("overview.kpi2Sub")}</div>
            </div>
            <div className="rounded-2xl bg-brand-900/85 border border-bg/10 p-4">
              <div className="text-[12px] text-on-dark-muted">{t("overview.kpi3Label")}</div>
              <div className="mt-1 text-[22px] font-semibold text-bg">
                <bdi dir="ltr">{t("overview.kpi3Value")}</bdi>
              </div>
              <div className="mt-1 text-[11px] text-on-dark-muted">{t("overview.kpi3Sub")}</div>
            </div>
            <div className="rounded-2xl bg-brand-900/85 border border-bg/10 p-4">
              <div className="text-[12px] text-on-dark-muted">{t("overview.kpi4Label")}</div>
              <div className="mt-1 text-[22px] font-semibold text-brand-300">
                <bdi dir="ltr">{t("overview.kpi4Value")}</bdi>
              </div>
              <div className="mt-1 text-[11px] text-on-dark-muted">
                <bdi dir="ltr">{t("overview.kpi4Sub")}</bdi>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white text-text border border-line overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-bg border-b border-line px-4 py-3">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-brand-900">
                <Building2 className="h-4 w-4 text-brand-500" />
                <span>{t("overview.tableTitle")}</span>
              </div>
              <span className="text-[11px] font-medium text-muted">
                {t("overview.tableSub")}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-start text-[13px]">
                <thead className="border-b border-line text-[11px] uppercase tracking-[0.07em] text-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-start">{t("overview.colProject")}</th>
                    <th className="px-4 py-3 font-semibold text-start">{t("overview.colBlock")}</th>
                    <th className="px-4 py-3 font-semibold text-start">{t("overview.colSizes")}</th>
                    <th className="px-4 py-3 font-semibold text-end">{t("overview.colBooked")}</th>
                    <th className="px-4 py-3 font-semibold text-end">{t("overview.colAvailable")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/70 tabular-nums">
                  {overviewRows.map((row) => (
                    <tr key={`${row.project}-${row.block}`}>
                      <td className="px-4 py-3 font-medium">{row.project}</td>
                      <td className="px-4 py-3 text-muted">{row.block}</td>
                      <td className="px-4 py-3 text-muted">{row.sizes}</td>
                      <td className="px-4 py-3 text-end font-semibold text-brand-700">
                        <bdi dir="ltr">{row.booked}</bdi>
                      </td>
                      <td className="px-4 py-3 text-end font-semibold">
                        <bdi dir="ltr">{row.available}</bdi>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BOOKINGS */}
      {tab === "bookings" && (
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 tabular-nums">
            <div className="rounded-2xl bg-brand-900/85 border border-bg/10 p-4">
              <div className="text-[12px] text-on-dark-muted">{t("bookings.card1Label")}</div>
              <div className="mt-1 text-[18px] font-semibold text-bg">{t("bookings.card1Title")}</div>
              <div className="mt-1 text-[11px] text-on-dark-muted">{t("bookings.card1Sub")}</div>
            </div>
            <div className="rounded-2xl bg-brand-900/85 border border-bg/10 p-4">
              <div className="text-[12px] text-on-dark-muted">{t("bookings.card2Label")}</div>
              <div className="mt-1 text-[20px] font-semibold text-bg">
                <bdi dir="ltr">{t("bookings.card2Value")}</bdi>
              </div>
              <div className="mt-1 text-[11px] text-brand-300 font-medium">{t("bookings.card2Sub")}</div>
            </div>
            <div className="rounded-2xl bg-brand-900/85 border border-bg/10 p-4">
              <div className="text-[12px] text-on-dark-muted">{t("bookings.card3Label")}</div>
              <div className="mt-1 text-[20px] font-semibold text-brand-300">
                <bdi dir="ltr">{t("bookings.card3Value")}</bdi>
              </div>
              <div className="mt-1 text-[11px] text-on-dark-muted">{t("bookings.card3Sub")}</div>
            </div>
          </div>

          <div className="rounded-2xl bg-white text-text border border-line overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-[13px]">
                <thead className="bg-bg border-b border-line text-[11px] uppercase tracking-[0.07em] text-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-start">{t("bookings.colEntry")}</th>
                    <th className="px-4 py-3 font-semibold text-start">{t("bookings.colVoucher")}</th>
                    <th className="px-4 py-3 font-semibold text-start">{t("bookings.colDate")}</th>
                    <th className="px-4 py-3 font-semibold text-end">{t("bookings.colAmount")}</th>
                    <th className="px-4 py-3 font-semibold text-end">{t("bookings.colStatus")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/70 tabular-nums">
                  {bookingRows.map((row) => (
                    <tr key={row.voucher}>
                      <td className="px-4 py-3 font-medium">{row.entry}</td>
                      <td className="px-4 py-3 font-mono text-muted">
                        <bdi dir="ltr">{row.voucher}</bdi>
                      </td>
                      <td className="px-4 py-3 text-muted">
                        <bdi dir="ltr">{row.date}</bdi>
                      </td>
                      <td className="px-4 py-3 text-end font-semibold">
                        <bdi dir="ltr">{row.amount}</bdi>
                      </td>
                      <td className="px-4 py-3 text-end">
                        {row.status === "Paid" ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-paid-bg px-2.5 py-0.5 text-[12px] font-semibold text-paid-fg">
                            <CheckCircle2 className="h-3 w-3 text-brand-500" /> {t("bookings.statusPaid")}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-awaiting-bg px-2.5 py-0.5 text-[12px] font-semibold text-awaiting-fg">
                            <Clock className="h-3 w-3 text-awaiting-fg" /> {t("bookings.statusAwaiting")}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-line bg-bg/70 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted">
              <span>{t("bookings.footerStatuses")}</span>
              <span className="font-medium text-brand-700">
                {t("bookings.footerNote")}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: OPERATIONS */}
      {tab === "operations" && (
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white text-text border border-line p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3.5">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                  {t("operations.refundEyebrow")}
                </div>
                <div className="mt-0.5 text-[16px] font-semibold text-brand-900">
                  {t("operations.refundTitle")}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-returned-bg px-2.5 py-1 text-[11px] font-semibold text-returned-fg">
                <RotateCcw className="h-3 w-3" /> {t("operations.refundBadge")}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5 tabular-nums text-[12px]">
              <div className="rounded-xl bg-bg p-3 border border-line">
                <div className="text-muted">{t("operations.confirmedLabel")}</div>
                <div className="mt-1 text-[15px] font-semibold">
                  <bdi dir="ltr">PKR 1,800,000</bdi>
                </div>
              </div>
              <div className="rounded-xl bg-bg p-3 border border-line">
                <div className="text-muted">{t("operations.deductionLabel")}</div>
                <div className="mt-1 text-[15px] font-semibold">
                  <bdi dir="ltr">PKR 150,000</bdi>
                </div>
              </div>
              <div className="rounded-xl bg-paid-bg p-3 border border-brand-500/25">
                <div className="text-paid-fg">{t("operations.netRefundLabel")}</div>
                <div className="mt-1 text-[15px] font-semibold text-brand-900">
                  <bdi dir="ltr">PKR 1,650,000</bdi>
                </div>
              </div>
            </div>
            <p className="mt-3 text-[12px] text-muted">
              {t("operations.refundNote")}
            </p>
          </div>

          <div className="rounded-2xl bg-white text-text border border-line p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-brand-500" />
                  <span className="text-[14px] font-semibold text-brand-900">
                    {t("operations.staffTitle")}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-paid-fg bg-paid-bg px-2.5 py-0.5 rounded-full">
                  {t("operations.staffBadge")}
                </span>
              </div>
              <div className="flex items-center justify-between text-[13px] tabular-nums">
                <span className="text-muted">{t("operations.payrollLabel")}</span>
                <span className="font-semibold text-brand-900">{t("operations.payrollValue")}</span>
              </div>
              <div className="flex items-center justify-between text-[13px] tabular-nums">
                <span className="text-muted">{t("operations.pettyLabel")}</span>
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand-700">
                  <Receipt className="h-3.5 w-3.5" /> {t("operations.pettyValue")}
                </span>
              </div>
              <div className="flex items-center justify-between text-[13px] tabular-nums">
                <span className="text-muted">{t("operations.loansLabel")}</span>
                <span className="font-semibold text-brand-900">{t("operations.loansValue")}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PORTAL */}
      {tab === "portal" && (
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white text-text border border-line p-5">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-brand-500" />
                <span className="text-[15px] font-semibold text-brand-900">
                  {t("portal.reportsTitle")}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-paid-fg bg-paid-bg px-2.5 py-0.5 rounded-full">
                {t("portal.reportsBadge")}
              </span>
            </div>
            <ul className="mt-3.5 space-y-2 text-[13px] text-muted">
              {reportItems.map((rep) => (
                <li key={rep.name} className="flex items-center justify-between">
                  <span>{rep.name}</span>
                  <span className="font-semibold text-brand-900">{rep.tag}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white text-text border border-line p-5">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <div className="flex items-center gap-2">
                <KeyPStamp className="w-6 h-7 shrink-0" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-500">
                    {t("portal.portalEyebrow")}
                  </div>
                  <div className="text-[15px] font-semibold text-brand-900">
                    {t("portal.portalTitle")}
                  </div>
                </div>
              </div>
              <Smartphone className="h-4 w-4 text-brand-500" />
            </div>
            <div className="mt-3.5 space-y-2 text-[13px] text-muted">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-500 shrink-0" />
                <span>{t("portal.portalPoint1")}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-500 shrink-0" />
                <span>{t("portal.portalPoint2")}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
