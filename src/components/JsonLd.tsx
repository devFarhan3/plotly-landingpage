"use client";

import React from "react";
import { useLocale, useTranslations } from "next-intl";
import { ACTIVE_SOCIAL_LINKS } from "@/lib/social";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://plotly.pk";

export function JsonLd() {
  const locale = useLocale();
  const tMeta = useTranslations("Metadata");
  const tFaq = useTranslations("Faq");
  const tWorkflow = useTranslations("Workflow");

  const faqItems = tFaq.raw("items") as Array<{ question: string; answer: string }>;
  const workflowSteps = tWorkflow.raw("steps") as Array<{
    step: string;
    title: string;
    description: string;
  }>;

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Plotly",
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/icon.svg`,
    sameAs: ACTIVE_SOCIAL_LINKS.map((s) => s.url),
    description: tMeta("description"),
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    knowsAbout: [
      "Housing society management software Pakistan",
      "Plot booking and installment ledger",
      "Bank voucher payment reconciliation",
      "Consumer number billing for housing schemes",
      "Real estate developer cash flow and commission tracking",
    ],
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Plotly",
    inLanguage: locale,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}/${locale}`,
    description: tMeta("description"),
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    inLanguage: locale,
    name: tWorkflow("title"),
    description: tWorkflow("subtitle"),
    step: workflowSteps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.description,
    })),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Plotly",
    inLanguage: locale,
    url: `${SITE_URL}/${locale}`,
    description: tMeta("ogTitle"),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
