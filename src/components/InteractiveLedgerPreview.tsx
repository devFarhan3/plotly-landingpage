"use client";

import React, { useState } from "react";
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

export function InteractiveLedgerPreview() {
  const [tab, setTab] = useState<TabMode>("overview");

  return (
    <div className="rounded-[28px] border border-white/15 bg-[#135047]/45 backdrop-blur-md p-4 sm:p-6 shadow-2xl">
      {/* Top Workspace Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#0B2E2A]/90 border border-white/10 px-4 py-2.5 mb-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#F5F4EE]/80">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#1B7C63]" />
          <span>PLOTLY SOCIETY WORKSPACE · CENTRAL ADMIN</span>
        </div>
        <div className="flex items-center gap-4 text-[#F5F4EE]/65">
          <span>MULTI-PROJECT ISOLATION</span>
          <span className="text-[#F2A93B] font-semibold">ROLE-BASED ACCESS</span>
        </div>
      </div>

      {/* Top Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.09em] text-[#F2A93B]">
            INTERACTIVE SOFTWARE PREVIEW
          </p>
          <p className="mt-0.5 text-[14px] text-[#F5F4EE]/80">
            Explore projects, bookings, installments, refunds, staff, expenses, reports &amp; buyer portal
          </p>
        </div>

        <div className="inline-flex flex-wrap rounded-full bg-[#0B2E2A] p-1 border border-white/15 gap-0.5">
          {[
            { id: "overview", label: "Overview & Projects" },
            { id: "bookings", label: "Bookings & Installments" },
            { id: "operations", label: "Refunds, Staff & Expenses" },
            { id: "portal", label: "Reports & Portal" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as TabMode)}
              className={`rounded-full px-3.5 py-1.5 text-[12px] sm:text-[13px] font-medium transition-colors cursor-pointer ${
                tab === item.id
                  ? "bg-[#F2A93B] text-[#0B2E2A] font-semibold"
                  : "text-[#F5F4EE]/75 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: SOCIETY OVERVIEW, PROJECTS, BLOCKS & PLOT INVENTORY */}
      {tab === "overview" && (
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
            <div className="rounded-2xl bg-[#0B2E2A]/85 border border-white/10 p-4">
              <div className="text-[12px] text-[#F5F4EE]/65">Total Projects</div>
              <div className="mt-1 text-[22px] font-semibold text-[#F5F4EE]">2 Schemes</div>
              <div className="mt-1 text-[11px] text-[#1B7C63] font-medium">Homes &amp; City</div>
            </div>
            <div className="rounded-2xl bg-[#0B2E2A]/85 border border-white/10 p-4">
              <div className="text-[12px] text-[#F5F4EE]/65">Total Plots</div>
              <div className="mt-1 text-[22px] font-semibold text-[#F5F4EE]">1,240</div>
              <div className="mt-1 text-[11px] text-[#F5F4EE]/60">892 Booked · 348 Available</div>
            </div>
            <div className="rounded-2xl bg-[#0B2E2A]/85 border border-white/10 p-4">
              <div className="text-[12px] text-[#F5F4EE]/65">Total Customers</div>
              <div className="mt-1 text-[22px] font-semibold text-[#F5F4EE]">764</div>
              <div className="mt-1 text-[11px] text-[#F5F4EE]/60">Portal logins active</div>
            </div>
            <div className="rounded-2xl bg-[#0B2E2A]/85 border border-white/10 p-4">
              <div className="text-[12px] text-[#F5F4EE]/65">Installment Collections</div>
              <div className="mt-1 text-[22px] font-semibold text-[#F2A93B]">PKR 48.5M</div>
              <div className="mt-1 text-[11px] text-[#F5F4EE]/60">PKR 12.4M pending</div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] text-[#0F1C1A] border border-[#DAD8CC] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#F5F4EE] border-b border-[#DAD8CC] px-4 py-3">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0B2E2A]">
                <Building2 className="h-4 w-4 text-[#1B7C63]" />
                <span>Project &amp; Block Inventory Summary</span>
              </div>
              <span className="text-[11px] font-medium text-[#4A5653]">
                Unique project, block &amp; plot numbers
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead className="border-b border-[#DAD8CC] text-[11px] uppercase tracking-[0.07em] text-[#4A5653]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Project</th>
                    <th className="px-4 py-3 font-semibold">Block</th>
                    <th className="px-4 py-3 font-semibold">Plot Sizes</th>
                    <th className="px-4 py-3 font-semibold text-right">Booked</th>
                    <th className="px-4 py-3 font-semibold text-right">Available</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DAD8CC]/70 tabular-nums">
                  <tr>
                    <td className="px-4 py-3 font-medium">Homes Scheme</td>
                    <td className="px-4 py-3 text-[#4A5653]">Block A &amp; B</td>
                    <td className="px-4 py-3 text-[#4A5653]">5 &amp; 10 Marla</td>
                    <td className="px-4 py-3 text-right font-semibold text-[#135047]">380</td>
                    <td className="px-4 py-3 text-right font-semibold">70</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Homes Scheme</td>
                    <td className="px-4 py-3 text-[#4A5653]">Block C</td>
                    <td className="px-4 py-3 text-[#4A5653]">5, 7 &amp; 10 Marla</td>
                    <td className="px-4 py-3 text-right font-semibold text-[#135047]">198</td>
                    <td className="px-4 py-3 text-right font-semibold">42</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">City Scheme</td>
                    <td className="px-4 py-3 text-[#4A5653]">Executive Block</td>
                    <td className="px-4 py-3 text-[#4A5653]">10 Marla &amp; 1 Kanal</td>
                    <td className="px-4 py-3 text-right font-semibold text-[#135047]">314</td>
                    <td className="px-4 py-3 text-right font-semibold">236</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CUSTOMERS, BOOKINGS & INSTALLMENT LEDGER */}
      {tab === "bookings" && (
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 tabular-nums">
            <div className="rounded-2xl bg-[#0B2E2A]/85 border border-white/10 p-4">
              <div className="text-[12px] text-[#F5F4EE]/65">Customer &amp; Booking</div>
              <div className="mt-1 text-[18px] font-semibold text-[#F5F4EE]">
                Plot C-14 · Homes Scheme
              </div>
              <div className="mt-1 text-[11px] text-[#F5F4EE]/65">
                Buyer: Tariq Mahmood · 10 Marla
              </div>
            </div>
            <div className="rounded-2xl bg-[#0B2E2A]/85 border border-white/10 p-4">
              <div className="text-[12px] text-[#F5F4EE]/65">Confirmed Paid</div>
              <div className="mt-1 text-[20px] font-semibold text-[#E3F3EE]">
                PKR 4,850,000
              </div>
              <div className="mt-1 text-[11px] text-[#1B7C63] font-medium">
                Advance + confirmed installments
              </div>
            </div>
            <div className="rounded-2xl bg-[#0B2E2A]/85 border border-white/10 p-4">
              <div className="text-[12px] text-[#F5F4EE]/65">Remaining Plot Balance</div>
              <div className="mt-1 text-[20px] font-semibold text-[#F2A93B]">
                PKR 2,409,500
              </div>
              <div className="mt-1 text-[11px] text-[#F5F4EE]/60">
                Auto-completes at PKR 0
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] text-[#0F1C1A] border border-[#DAD8CC] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead className="bg-[#F5F4EE] border-b border-[#DAD8CC] text-[11px] uppercase tracking-[0.07em] text-[#4A5653]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Entry</th>
                    <th className="px-4 py-3 font-semibold">Voucher / Consumer No.</th>
                    <th className="px-4 py-3 font-semibold">Date</th>
                    <th className="px-4 py-3 font-semibold text-right">Amount (PKR)</th>
                    <th className="px-4 py-3 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DAD8CC]/70 tabular-nums">
                  <tr>
                    <td className="px-4 py-3 font-medium">Booking Advance</td>
                    <td className="px-4 py-3 font-mono text-[#4A5653]">9042-408901</td>
                    <td className="px-4 py-3 text-[#4A5653]">14 Sep</td>
                    <td className="px-4 py-3 text-right font-semibold">2,500,000</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E3F3EE] px-2.5 py-0.5 text-[12px] font-semibold text-[#135047]">
                        <CheckCircle2 className="h-3 w-3 text-[#1B7C63]" /> Paid
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Installment 01</td>
                    <td className="px-4 py-3 font-mono text-[#4A5653]">9042-408908</td>
                    <td className="px-4 py-3 text-[#4A5653]">12 Oct</td>
                    <td className="px-4 py-3 text-right font-semibold">2,350,000</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E3F3EE] px-2.5 py-0.5 text-[12px] font-semibold text-[#135047]">
                        <CheckCircle2 className="h-3 w-3 text-[#1B7C63]" /> Paid
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Installment 02 + Development Charge</td>
                    <td className="px-4 py-3 font-mono text-[#4A5653]">9042-408912</td>
                    <td className="px-4 py-3 text-[#4A5653]">Due 12 Dec</td>
                    <td className="px-4 py-3 text-right font-semibold">1,240,500</td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF1DC] px-2.5 py-0.5 text-[12px] font-semibold text-[#8C5B0D]">
                        <Clock className="h-3 w-3 text-[#F2A93B]" /> Awaiting
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="border-t border-[#DAD8CC] bg-[#F5F4EE]/70 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#4A5653]">
              <span>Statuses: Pending · Processing · Partial · Paid · Completed · Failed · Returned</span>
              <span className="font-medium text-[#135047]">
                Optional Bank Collection can be toggled on or off per society
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: REFUNDS, EMPLOYEES & PETTY CASH / EXPENSES */}
      {tab === "operations" && (
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Refund & Plot Release */}
          <div className="rounded-2xl bg-[#FFFFFF] text-[#0F1C1A] border border-[#DAD8CC] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DAD8CC] pb-3.5">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#5B6663]">
                  REFUND &amp; CANCELLATION
                </div>
                <div className="mt-0.5 text-[16px] font-semibold text-[#0B2E2A]">
                  Plot 09, Block B · Released to Stock
                </div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECEAE2] px-2.5 py-1 text-[11px] font-semibold text-[#4A5653]">
                <RotateCcw className="h-3 w-3" /> (Returned)
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5 tabular-nums text-[12px]">
              <div className="rounded-xl bg-[#F5F4EE] p-3 border border-[#DAD8CC]">
                <div className="text-[#5B6663]">Confirmed</div>
                <div className="mt-1 text-[15px] font-semibold">PKR 1,800,000</div>
              </div>
              <div className="rounded-xl bg-[#F5F4EE] p-3 border border-[#DAD8CC]">
                <div className="text-[#5B6663]">Deduction</div>
                <div className="mt-1 text-[15px] font-semibold">PKR 150,000</div>
              </div>
              <div className="rounded-xl bg-[#E3F3EE] p-3 border border-[#1B7C63]/25">
                <div className="text-[#135047]">Net Refund</div>
                <div className="mt-1 text-[15px] font-semibold text-[#0B2E2A]">PKR 1,650,000</div>
              </div>
            </div>
            <p className="mt-3 text-[12px] text-[#4A5653]">
              Refund installments track payout progress (Pending, Processing, Partial, Completed) without exceeding net refund.
            </p>
          </div>

          {/* Employee Salary & Petty Cash */}
          <div className="rounded-2xl bg-[#FFFFFF] text-[#0F1C1A] border border-[#DAD8CC] p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#DAD8CC] pb-3">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#1B7C63]" />
                  <span className="text-[14px] font-semibold text-[#0B2E2A]">
                    Staff Salaries &amp; Dealer Commission
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-[#135047] bg-[#E3F3EE] px-2.5 py-0.5 rounded-full">
                  CNIC Deduplicated
                </span>
              </div>
              <div className="flex items-center justify-between text-[13px] tabular-nums">
                <span className="text-[#4A5653]">Employee Payroll (Dated Salary History)</span>
                <span className="font-semibold text-[#0B2E2A]">Monthly Register</span>
              </div>
              <div className="flex items-center justify-between text-[13px] tabular-nums">
                <span className="text-[#4A5653]">Petty Cash Entry (Site Maintenance)</span>
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#135047]">
                  <Receipt className="h-3.5 w-3.5" /> Receipt Photo Attached
                </span>
              </div>
              <div className="flex items-center justify-between text-[13px] tabular-nums">
                <span className="text-[#4A5653]">Society Loans &amp; Land Investments</span>
                <span className="font-semibold text-[#0B2E2A]">Tracked in Cash Flow</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: REPORTS & CUSTOMER SELF-SERVICE PORTAL */}
      {tab === "portal" && (
        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Reports & Analytics */}
          <div className="rounded-2xl bg-[#FFFFFF] text-[#0F1C1A] border border-[#DAD8CC] p-5">
            <div className="flex items-center justify-between border-b border-[#DAD8CC] pb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#1B7C63]" />
                <span className="text-[15px] font-semibold text-[#0B2E2A]">
                  14 Management &amp; Audit Reports
                </span>
              </div>
              <span className="text-[11px] font-semibold text-[#135047] bg-[#E3F3EE] px-2.5 py-0.5 rounded-full">
                Screen &amp; PDF
              </span>
            </div>
            <ul className="mt-3.5 space-y-2 text-[13px] text-[#4A5653]">
              <li className="flex items-center justify-between">
                <span>Customer / Plot Statement &amp; Booking Reports</span>
                <span className="font-semibold text-[#0B2E2A]">PDF</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Plot Inventory &amp; Plot Payment Status</span>
                <span className="font-semibold text-[#0B2E2A]">PDF</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Collection Report (Project, Block &amp; Plot)</span>
                <span className="font-semibold text-[#135047]">Screen</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Refund, Commission, Payroll, Petty Cash &amp; Cash Flow</span>
                <span className="font-semibold text-[#0B2E2A]">PDF</span>
              </li>
            </ul>
          </div>

          {/* Customer Portal */}
          <div className="rounded-2xl bg-[#FFFFFF] text-[#0F1C1A] border border-[#DAD8CC] p-5">
            <div className="flex items-center justify-between border-b border-[#DAD8CC] pb-3">
              <div className="flex items-center gap-2">
                <KeyPStamp className="w-6 h-7 shrink-0" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#1B7C63]">
                    CUSTOMER SELF-SERVICE PORTAL
                  </div>
                  <div className="text-[15px] font-semibold text-[#0B2E2A]">
                    Phone-Number Login for Plot Buyers
                  </div>
                </div>
              </div>
              <Smartphone className="h-4 w-4 text-[#1B7C63]" />
            </div>
            <div className="mt-3.5 space-y-2 text-[13px] text-[#4A5653]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#1B7C63] shrink-0" />
                <span>Buyers see only their own plots, installments, and charges.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#1B7C63] shrink-0" />
                <span>View receipts, print payment vouchers, and download Plot Statement PDFs.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
