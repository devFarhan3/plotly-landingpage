"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Logo } from "@/components/PlotlyLogo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { SocialLinks } from "@/components/SocialLinks";
import { ScrollWorldSection } from "@/components/ScrollWorldSection";
import { InteractiveLedgerPreview } from "@/components/InteractiveLedgerPreview";
import { PlotInventoryComparison } from "@/components/PlotInventoryComparison";
import { ModulesInteractiveIndex } from "@/components/ModulesInteractiveIndex";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { DemoModal, type ModalMode } from "@/components/DemoModal";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { JsonLd } from "@/components/JsonLd";

gsap.registerPlugin(ScrollTrigger);

interface TrustItem {
  title: string;
  description: string;
}

interface RoleItem {
  role: string;
  detail: string;
}

interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  meta: string;
}

interface AudienceItem {
  title: string;
  summary: string;
  scope: string;
}

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  capacity: string;
  summary: string;
  highlights: string[];
  featured: boolean;
}

interface FaqItem {
  question: string;
  answer: string;
}

export default function HomePage() {
  const locale = useLocale();
  const isRTL = locale === "ur";

  const tHero = useTranslations("Hero");
  const tTrust = useTranslations("TrustStrip");
  const tOverview = useTranslations("Overview");
  const tLedger = useTranslations("Ledger");
  const tWorkflow = useTranslations("Workflow");
  const tAudience = useTranslations("TargetAudience");
  const tPricing = useTranslations("Pricing");
  const tFaq = useTranslations("Faq");
  const tFooter = useTranslations("Footer");

  const trustItems = tTrust.raw("items") as TrustItem[];
  const roles = tLedger.raw("roles") as RoleItem[];
  const workflowSteps = tWorkflow.raw("steps") as WorkflowStep[];
  const audiences = tAudience.raw("items") as AudienceItem[];
  const pricingPlans = tPricing.raw("plans") as PricingPlan[];
  const faqItems = tFaq.raw("items") as FaqItem[];

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("portal");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [footerName, setFooterName] = useState("");
  const [footerSociety, setFooterSociety] = useState("");
  const [footerPhone, setFooterPhone] = useState("");
  const [footerError, setFooterError] = useState("");
  const [footerSent, setFooterSent] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const openPortal = () => {
    setModalMode("portal");
    setModalOpen(true);
  };

  const openDemo = () => {
    setModalMode("demo");
    setModalOpen(true);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const dir = isRTL ? -1 : 1;
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.82,
        ease: "power3.out",
      });

      gsap.to(".hero-ring-spin", {
        rotation: 360 * dir,
        duration: 18,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".hero-bg-wordmark", {
        yPercent: -16,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      const words = gsap.utils.toArray<HTMLElement>(".about-word");
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.2, y: 10 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.035,
            ease: "power2.out",
            scrollTrigger: {
              trigger: "#overview",
              start: "top 78%",
              end: "center 52%",
              scrub: 0.5,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".wf-card").forEach((card, i) => {
        const startTilt = (i % 2 === 0 ? -2.4 : 2.4) * dir;
        gsap.fromTo(
          card,
          { y: 36, opacity: 0, rotation: startTilt },
          {
            y: 0,
            opacity: 1,
            rotation: 0,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      gsap.fromTo(
        ".footer-watermark",
        { y: 70, scale: 0.92, opacity: 0.08 },
        {
          y: 0,
          scale: 1,
          opacity: 0.14,
          ease: "none",
          scrollTrigger: {
            trigger: "#contact",
            start: "top bottom",
            end: "bottom bottom",
            scrub: 0.8,
          },
        }
      );

      ScrollTrigger.refresh();
    }, pageRef);

    return () => ctx.revert();
  }, [isRTL]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroVisualRef.current) return;
    const rect = heroVisualRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!footerName.trim() || !footerSociety.trim() || !footerPhone.trim()) {
      setFooterError(tFooter("errorRequired"));
      return;
    }
    setFooterError("");
    setFooterSent(true);
  };

  const trustIcons = [ShieldCheck, Building2, FileCheck2, Users];
  const roleIcons = [Building2, Users, ShieldCheck, FileCheck2];

  return (
    <div ref={pageRef} id="top" className="min-h-screen bg-bg text-text overflow-x-clip">
      <JsonLd />
      <Preloader />
      <Navbar onOpenPortal={openPortal} onBookDemo={openDemo} />

      <main className="overflow-x-clip">
        {/* ============================================================
            HERO — Deep Indigo Architectural Frame + Giant Watermark
           ============================================================ */}
        <section className="pt-24 sm:pt-28 pb-12 px-3 sm:px-6 lg:px-8 bg-bg">
          <div className="mx-auto max-w-[1360px] relative overflow-hidden rounded-[32px] sm:rounded-[40px] bg-brand-900 text-bg border border-brand-700 shadow-[0_30px_90px_rgba(27,21,83,0.22)]">
            <div className="pointer-events-none absolute inset-0 survey-grid-dark" />

            <div
              aria-hidden="true"
              dir="ltr"
              className="hero-bg-wordmark pointer-events-none select-none absolute top-4 inset-x-0 flex justify-center overflow-hidden"
            >
              <span className="plotly-wordmark font-[family-name:var(--font-bricolage)] font-semibold tracking-[-0.05em] text-[22vw] lg:text-[230px] leading-none text-bg/[0.055]">
                PLOTLY
              </span>
            </div>

            <div className="relative z-10 px-5 sm:px-10 lg:px-14 pt-10 sm:pt-14 pb-8 sm:pb-12">
              <div className="hero-stagger flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-bg/15 bg-brand-700/60 px-4 py-1.5 text-[12px] font-semibold uppercase tracking-[0.1em] text-bg">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span>{tHero("eyebrow")}</span>
                </div>
                <span className="text-[13px] font-medium text-on-dark-muted tabular-nums">
                  {tHero("credibility")}
                </span>
              </div>

              <div className="hero-stagger mt-7 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-8">
                  <h1 className="font-display-h1 text-[42px] sm:text-[62px] lg:text-[74px] text-bg">
                    {tHero("headlineLine1")}
                    <br />
                    <span className="text-brand-300">{tHero("headlineLine2")}</span>
                  </h1>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-[16px] sm:text-[18px] text-on-dark-muted leading-[1.6]">
                    {tHero("subtitle")}
                  </p>
                </div>
              </div>

              <div className="hero-stagger mt-7 flex flex-wrap items-center justify-between gap-6">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <button
                      type="button"
                      onClick={openDemo}
                      className="group inline-flex items-center gap-3 rounded-full bg-accent hover:bg-accent/90 text-brand-900 ps-6 pe-2.5 py-2 text-[15px] sm:text-[16px] font-semibold transition-all cursor-pointer shadow-[0_8px_28px_rgba(255,122,26,0.3)]"
                    >
                      <span>{tHero("primaryCta")}</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 text-bg transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const el = document.querySelector("#modules");
                        if (!el) return;
                        if (window.__plotlyLenis) {
                          window.__plotlyLenis.scrollTo(el as HTMLElement, { offset: -84 });
                        } else {
                          el.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-bg/25 hover:border-bg/55 bg-bg/5 hover:bg-bg/10 px-5 py-3 text-[14px] font-medium text-bg transition-colors cursor-pointer"
                    >
                      <span>{tHero("secondaryCta")}</span>
                      <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                    </button>
                  </div>
                  <p className="text-[13px] text-on-dark-muted tabular-nums">
                    {tHero("plansNote")}
                  </p>
                </div>

                <div className="flex items-center gap-6 sm:gap-8">
                  <div className="hidden sm:flex items-center gap-3">
                    <div dir="ltr" className="relative h-14 w-14 flex items-center justify-center">
                      <svg
                        viewBox="0 0 100 100"
                        className="hero-ring-spin h-14 w-14 text-on-dark-muted"
                        aria-hidden="true"
                      >
                        <defs>
                          <path
                            id="circlePath"
                            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                          />
                        </defs>
                        <text fontSize="11.2" fontWeight="600" letterSpacing="2.4" fill="currentColor">
                          <textPath href="#circlePath">{tHero("scrollBadge")}</textPath>
                        </text>
                      </svg>
                      <span className="absolute h-2.5 w-2.5 rounded-full bg-accent" />
                    </div>
                  </div>

                  <div className="flex items-center gap-6 tabular-nums border-s border-bg/15 ps-6">
                    <div>
                      <div className="text-[24px] sm:text-[28px] font-semibold text-bg">
                        <bdi dir="ltr">12</bdi>
                      </div>
                      <div className="text-[11px] uppercase tracking-[0.06em] text-on-dark-muted">
                        {tHero("kpiDoubleBookings")}
                      </div>
                    </div>
                    <div>
                      <div className="text-[24px] sm:text-[28px] font-semibold text-brand-300">
                        <bdi dir="ltr">14</bdi>
                      </div>
                      <div className="text-[11px] uppercase tracking-[0.06em] text-on-dark-muted">
                        {tHero("kpiAuditPdfs")}
                      </div>
                    </div>
                    <div className="hidden sm:block">
                      <div className="text-[24px] sm:text-[28px] font-semibold text-brand-300">
                        <bdi dir="ltr">4</bdi>
                      </div>
                      <div className="text-[11px] uppercase tracking-[0.06em] text-on-dark-muted">
                        {tHero("kpiBankLocked")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Framed Architectural Diorama Stage */}
              <div
                ref={heroVisualRef}
                onMouseMove={handleHeroMouseMove}
                onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
                className="hero-stagger relative mt-8 sm:mt-10 rounded-[24px] overflow-hidden border border-bg/15 bg-text aspect-[16/9] sm:aspect-[21/9]"
              >
                <img
                  src="/images/scene-hero.jpg"
                  alt={tHero("heroImgAlt")}
                  className="h-full w-full object-cover"
                />

                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: spot.active ? 1 : 0,
                    background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(255, 122, 26, 0.24), rgba(14, 90, 158, 0.16) 45%, transparent 72%)`,
                  }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/55 to-brand-900/45" />

                <div className="hero-float hidden sm:flex absolute bottom-5 start-5 rounded-2xl border border-line bg-white/95 backdrop-blur-md p-4 text-text shadow-xl max-w-[300px] flex-col gap-2">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-500">
                      {tHero("paidCardEyebrow")}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-paid-bg px-2.5 py-0.5 text-[11px] font-semibold text-paid-fg">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-500" /> {tHero("paidCardBadge")}
                    </span>
                  </div>
                  <div className="text-[17px] font-semibold text-brand-900 tabular-nums">
                    {tHero("paidCardTitlePrefix")}{" "}
                    <bdi dir="ltr">{tHero("paidCardTitleAmount")}</bdi>{" "}
                    {tHero("paidCardTitleSuffix")}
                  </div>
                  <div className="text-[12px] text-muted tabular-nums">
                    {tHero("paidCardSubPrefix")}{" "}
                    <bdi dir="ltr">{tHero("paidCardConsumer")}</bdi>
                  </div>
                </div>

                <div className="hero-float absolute bottom-3 end-3 sm:bottom-5 sm:end-5 rounded-2xl border border-bg/20 bg-brand-900/90 backdrop-blur-md px-4 py-3 text-bg shadow-xl">
                  <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-brand-300">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <span>{tHero("awaitingCardEyebrow")}</span>
                  </div>
                  <div className="mt-1 text-[16px] sm:text-[18px] font-semibold tabular-nums">
                    <bdi dir="ltr">{tHero("awaitingCardAmount")}</bdi>{" "}
                    {tHero("awaitingCardSuffix")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================================================
            4-COLUMN TRUST STRIP
           ============================================================ */}
        <section aria-label={tTrust("ariaLabel")} className="border-y border-line bg-white/75">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {trustItems.map((item, idx) => {
                const Icon = trustIcons[idx] ?? ShieldCheck;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <Icon className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[14px] font-semibold text-brand-900">{item.title}</div>
                      <p className="text-[13px] text-muted mt-0.5">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            OVERVIEW / ABOUT STATEMENT
           ============================================================ */}
        <section id="overview" className="py-20 sm:py-28 bg-bg">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
                  {tOverview("eyebrow")}
                </p>
                <p className="mt-3 text-[15px] text-muted max-w-xs leading-relaxed">
                  {tOverview("subtitle")}
                </p>
              </div>

              <div className="lg:col-span-8">
                <h2 className="font-display-h2 text-[30px] sm:text-[42px] lg:text-[48px] text-brand-900 leading-[1.12]">
                  {tOverview("statement")
                    .split(" ")
                    .map((word, idx) => (
                      <span key={idx} className="about-word inline-block me-[0.26em]">
                        {word}
                      </span>
                    ))}
                </h2>
              </div>
            </div>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="rounded-[28px] border border-line bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-paid-bg px-3 py-1 text-[12px] font-semibold text-paid-fg">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-500" /> {tOverview("card1Badge")}
                    </span>
                    <div className="font-display-h2 mt-4 text-[28px] sm:text-[34px] text-brand-900">
                      {tOverview("card1Title")}
                    </div>
                    <p className="mt-2 text-[16px] text-muted leading-relaxed">
                      {tOverview("card1Body")}
                    </p>
                  </div>
                </div>
                <div className="border-t border-line pt-4 flex items-center justify-between text-[13px] font-medium text-muted">
                  <span>{tOverview("card1Rule")}</span>
                  <span className="text-brand-500 font-semibold">{tOverview("card1Tag")}</span>
                </div>
              </article>

              <article className="rounded-[28px] border border-line bg-white p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-awaiting-bg px-3 py-1 text-[12px] font-semibold text-awaiting-fg">
                      <span className="h-2 w-2 rounded-full bg-accent" /> {tOverview("card2Badge")}
                    </span>
                    <div className="font-display-h2 mt-4 text-[28px] sm:text-[34px] text-brand-900">
                      {tOverview("card2Title")}
                    </div>
                    <p className="mt-2 text-[16px] text-muted leading-relaxed">
                      {tOverview("card2Body")}
                    </p>
                  </div>
                </div>
                <div className="border-t border-line pt-4 flex items-center justify-between text-[13px] font-medium text-muted">
                  <span>{tOverview("card2Rule")}</span>
                  <span className="text-brand-900 font-semibold">{tOverview("card2Tag")}</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============================================================
            SCROLL-WORLD FLY-THROUGH
           ============================================================ */}
        <ScrollWorldSection />

        {/* ============================================================
            DARK INDIGO CONTRAST BAND
           ============================================================ */}
        <section id="ledger" className="py-24 sm:py-32 bg-brand-900 text-bg">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-300">
                  {tLedger("eyebrow")}
                </p>
                <h2 className="font-display-h2 mt-3 text-[34px] sm:text-[46px] text-bg">
                  {tLedger("title")}
                </h2>
              </div>
              <div className="lg:col-span-6 lg:text-end">
                <p className="text-[17px] text-on-dark-muted max-w-xl lg:ms-auto leading-[1.6]">
                  {tLedger("subtitle")}
                </p>
              </div>
            </div>

            <InteractiveLedgerPreview />

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {roles.map((item, idx) => {
                const Icon = roleIcons[idx] ?? Building2;
                return (
                  <div
                    key={item.role}
                    className="rounded-2xl border border-bg/15 bg-brand-700/35 p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-900 border border-bg/15 text-brand-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-[18px] font-semibold text-bg">{item.role}</h3>
                    <p className="mt-1.5 text-[14px] text-on-dark-muted leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ============================================================
            HOW IT WORKS (STEP BY STEP)
           ============================================================ */}
        <section id="workflow" className="py-24 sm:py-32 bg-bg">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
                  {tWorkflow("eyebrow")}
                </p>
                <h2 className="font-display-h2 mt-3 text-[34px] sm:text-[46px] text-brand-900">
                  {tWorkflow("title")}
                </h2>
              </div>
              <div className="lg:col-span-7">
                <p className="text-[17px] text-muted max-w-2xl leading-[1.6]">
                  {tWorkflow("subtitle")}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workflowSteps.map((st) => (
                <article
                  key={st.step}
                  className="wf-card rounded-[28px] border border-line bg-white p-7 sm:p-9 shadow-[0_14px_40px_rgba(27,21,83,0.05)] flex flex-col justify-between gap-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-[family-name:var(--font-bricolage)] text-[42px] font-semibold tracking-[-0.03em] text-brand-900 tabular-nums">
                      <bdi dir="ltr">{st.step}</bdi>
                    </span>
                    <span className="rounded-full border border-line bg-bg px-3 py-1 text-[12px] font-semibold text-brand-700">
                      {st.meta}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display-h3 text-[24px] text-brand-900">{st.title}</h3>
                    <p className="mt-2.5 text-[16px] text-muted leading-[1.6]">
                      {st.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            BLOCK INVENTORY GRID & COMPARISON
           ============================================================ */}
        <PlotInventoryComparison onBookDemo={openDemo} />

        {/* ============================================================
            MODULES & 14 REPORTS
           ============================================================ */}
        <ModulesInteractiveIndex onBookDemo={openDemo} />

        {/* ============================================================
            TARGET AUDIENCE
           ============================================================ */}
        <section className="py-20 sm:py-24 bg-bg border-t border-line">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
                  {tAudience("eyebrow")}
                </p>
                <h2 className="font-display-h2 mt-3 text-[32px] sm:text-[42px] text-brand-900">
                  {tAudience("title")}
                </h2>
              </div>
              <p className="text-[15px] text-muted max-w-md">
                {tAudience("subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {audiences.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[28px] border border-line bg-white p-7 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div>
                    <span className="inline-flex items-center rounded-full bg-paid-bg px-3 py-1 text-[12px] font-semibold text-paid-fg">
                      {item.scope}
                    </span>
                    <h3 className="font-display-h3 mt-5 text-[22px] sm:text-[24px] text-brand-900">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[16px] text-muted leading-[1.6]">
                      {item.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            TESTIMONIALS / TRUST CAPABILITIES
           ============================================================ */}
        <TestimonialsSection />

        {/* ============================================================
            PRICING
           ============================================================ */}
        <section id="pricing" className="py-20 sm:py-24 bg-brand-900 text-bg">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-300">
                  {tPricing("eyebrow")}
                </p>
                <h2 className="font-display-h2 mt-3 text-[34px] sm:text-[44px] text-bg">
                  {tPricing("title")}
                </h2>
              </div>
              <p className="text-[16px] text-on-dark-muted max-w-md">
                {tPricing("subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {pricingPlans.map((plan) => (
                <article
                  key={plan.name}
                  className={`rounded-[28px] border p-7 flex flex-col justify-between gap-6 ${
                    plan.featured
                      ? "bg-brand-700/75 border-brand-300/60 shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
                      : "bg-brand-700/35 border-bg/15"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[20px] font-semibold text-bg">{plan.name}</h3>
                      <span className="rounded-full bg-brand-900 border border-bg/15 px-3 py-1 text-[12px] font-medium text-brand-300">
                        {plan.capacity}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-1.5 tabular-nums">
                      <span className="font-[family-name:var(--font-bricolage)] text-[36px] font-semibold text-bg">
                        {plan.price}
                      </span>
                      <span className="text-[14px] text-on-dark-muted">{plan.period}</span>
                    </div>

                    <p className="mt-2 text-[14px] text-on-dark-muted leading-relaxed">
                      {plan.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-bg/15 pt-5 text-[14px] text-bg/95">
                      {plan.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-on-dark-muted shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={openDemo}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full h-12 px-5 text-[14px] font-semibold transition-colors cursor-pointer ${
                      plan.featured
                        ? "bg-accent hover:bg-accent/90 text-brand-900"
                        : "bg-bg/10 hover:bg-bg/20 text-bg border border-bg/20"
                    }`}
                  >
                    <span>{tPricing("ctaButton")}</span>
                    <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================
            FAQ SECTION
           ============================================================ */}
        <section id="faq" className="py-24 sm:py-28 bg-white border-t border-line">
          <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5">
                <p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-brand-500">
                  {tFaq("eyebrow")}
                </p>
                <h2 className="font-display-h2 mt-3 text-[34px] sm:text-[44px] text-brand-900">
                  {tFaq("title")}
                </h2>
                <p className="mt-4 text-[16px] text-muted leading-[1.6]">
                  {tFaq("subtitle")}
                </p>
                <button
                  type="button"
                  onClick={openDemo}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent/90 text-brand-900 px-5 py-3 text-[14px] font-semibold transition-colors cursor-pointer"
                >
                  <span>{tFaq("ctaButton")}</span>
                  <ArrowRight className="h-4 w-4 rtl:-scale-x-100" />
                </button>
              </div>

              <div className="lg:col-span-7 divide-y divide-line border-y border-line">
                {faqItems.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.question} className="py-5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-start cursor-pointer"
                      >
                        <span className="text-[18px] font-semibold text-brand-900">
                          {item.question}
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 ${
                            isOpen ? "rotate-180 bg-brand-900 text-bg" : "bg-bg text-brand-900"
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </button>
                      {isOpen && (
                        <p className="mt-3 pe-10 text-[16px] text-muted leading-[1.65]">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ============================================================
          FOOTER
         ============================================================ */}
      <footer id="contact" className="relative overflow-hidden bg-brand-900 text-bg pt-20 pb-12">
        <div
          aria-hidden="true"
          dir="ltr"
          className="footer-watermark pointer-events-none select-none absolute -bottom-10 inset-x-0 flex justify-center overflow-hidden"
        >
          <span className="plotly-wordmark font-[family-name:var(--font-bricolage)] font-semibold tracking-[-0.05em] text-[24vw] lg:text-[260px] leading-none text-bg">
            Plotly.
          </span>
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-bg/15 pb-14">
            <div className="lg:col-span-7">
              <Logo variant="dark" showTagline taglineText={tFooter("tagline")} size="lg" />
              <h2 className="font-display-h2 mt-8 text-[36px] sm:text-[52px] text-bg">
                {tFooter("headline")}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[24px] border border-bg/15 bg-brand-700/45 backdrop-blur-sm p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)]">
                {footerSent ? (
                  <div className="py-4 text-center">
                    <CheckCircle2 className="h-10 w-10 text-brand-300 mx-auto" />
                    <h3 className="font-display-h3 mt-3 text-[20px] text-bg">
                      {tFooter("sentTitle")}
                    </h3>
                    <p className="mt-1.5 text-[14px] text-on-dark-muted">
                      {tFooter("sentBodyPrefix")}{" "}
                      <bdi dir="ltr" className="font-semibold text-bg">
                        {footerPhone || "WhatsApp"}
                      </bdi>{" "}
                      {tFooter("sentBodySuffix")}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFooterSent(false);
                        setFooterName("");
                        setFooterSociety("");
                        setFooterPhone("");
                      }}
                      className="mt-4 text-[13px] font-semibold text-brand-300 hover:underline underline-offset-4 cursor-pointer"
                    >
                      {tFooter("sendAnother")}
                    </button>
                  </div>
                ) : (
                  <form noValidate onSubmit={handleFooterSubmit} className="space-y-3">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-300">
                        {tFooter("formEyebrow")}
                      </span>
                      <span className="text-[12px] text-on-dark-muted tabular-nums">
                        {tFooter("formPrice")}
                      </span>
                    </div>
                    <input
                      id="footer-name"
                      name="name"
                      type="text"
                      required
                      value={footerName}
                      onChange={(e) => setFooterName(e.target.value)}
                      placeholder={tFooter("namePlaceholder")}
                      aria-label={tFooter("nameLabel")}
                      className="w-full rounded-xl border border-bg/15 bg-brand-900/80 px-4 py-2.5 text-[14px] text-bg placeholder:text-on-dark-muted/65 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <input
                      id="footer-society"
                      name="society"
                      type="text"
                      required
                      value={footerSociety}
                      onChange={(e) => setFooterSociety(e.target.value)}
                      placeholder={tFooter("societyPlaceholder")}
                      aria-label={tFooter("societyLabel")}
                      className="w-full rounded-xl border border-bg/15 bg-brand-900/80 px-4 py-2.5 text-[14px] text-bg placeholder:text-on-dark-muted/65 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <input
                      id="footer-phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={footerPhone}
                      onChange={(e) => setFooterPhone(e.target.value)}
                      placeholder={tFooter("phonePlaceholder")}
                      aria-label={tFooter("phoneLabel")}
                      className="w-full rounded-xl border border-bg/15 bg-brand-900/80 px-4 py-2.5 text-[14px] text-bg placeholder:text-on-dark-muted/65 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    {footerError && (
                      <p role="alert" className="text-[12px] font-medium text-brand-300">
                        {footerError}
                      </p>
                    )}
                    <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                      <button
                        type="submit"
                        className="flex-1 group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent hover:bg-accent/90 text-brand-900 px-5 py-2.5 text-[14px] font-semibold transition-all cursor-pointer shadow-[0_8px_28px_rgba(255,122,26,0.28)]"
                      >
                        <span>{tFooter("submitButton")}</span>
                        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100 transition-transform duration-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                      <button
                        type="button"
                        onClick={openPortal}
                        className="inline-flex items-center justify-center rounded-full border border-bg/25 hover:border-bg/55 px-4 py-2.5 text-[13px] font-medium text-bg transition-colors cursor-pointer"
                      >
                        {tFooter("portalButton")}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[13px] text-on-dark-muted">
            <div className="flex flex-wrap items-center gap-6">
              <a href="#workflow" className="hover:text-bg transition-colors">
                {tFooter("navHowItWorks")}
              </a>
              <a href="#modules" className="hover:text-bg transition-colors">
                {tFooter("navModules")}
              </a>
              <a href="#ledger" className="hover:text-bg transition-colors">
                {tFooter("navLedger")}
              </a>
              <a href="#pricing" className="hover:text-bg transition-colors">
                {tFooter("navPricing")}
              </a>
              <a href="#faq" className="hover:text-bg transition-colors">
                {tFooter("navFaq")}
              </a>
              <LanguageSwitcher variant="dark" />
            </div>
            <SocialLinks variant="dark" />
          </div>

          <div className="mt-4 border-t border-bg/10 pt-4 text-center text-[13px] text-on-dark-muted">
            <bdi dir="ltr">© {new Date().getFullYear()}</bdi> {tFooter("allRightsReserved")}{" "}
            <a
              href="https://www.algosoltech.com/"
              target="_blank"
              rel="noopener"
              className="font-semibold text-bg hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-brand-900 rounded-sm transition-colors"
            >
              {tFooter("companyName")}
            </a>
          </div>
        </div>
      </footer>

      <DemoModal open={modalOpen} initialMode={modalMode} onClose={() => setModalOpen(false)} />
      <WhatsAppFloat />
    </div>
  );
}
