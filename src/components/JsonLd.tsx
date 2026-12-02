import React from "react";
import { FAQS, WORKFLOW_STEPS } from "@/data/plotlyData";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://plotly.pk";

export function JsonLd() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Plotly",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "Plot and housing society management software for Pakistan. Track plots, bookings, installments, bank-confirmed vouchers, refunds, dealer commissions, and cash flow.",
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
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "Complete Housing Society & Plot Management Software. Manage plots, customers, bookings, installments, refunds, dealer commissions, employees, expenses, loans, investments, reports, and customer portal from one centralized platform.",
    featureList: [
      "Plot & Project Management across multiple housing schemes and blocks",
      "Customer Management with automatic phone-login Customer Portal",
      "Booking & Installment Management with vouchers and optional bank payment collection",
      "Refund & Cancellation Management with plot release and installment payouts",
      "CNIC-unique Dealer Commission Management and Employee Salary Management",
      "Expenses & Petty Cash with receipt images, Loan Management, and Investment Management",
      "14 Management & Audit Reports (screen reports and printable PDFs)",
      "User Roles & Permissions with isolated society data",
    ],
    offers: {
      "@type": "Offer",
      priceCurrency: "PKR",
      description: "Module-based pricing tailored to the active modules and schemes of each housing society.",
      availability: "https://schema.org/InStock",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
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
    name: "How a plot sale and bank confirmation runs in Plotly",
    description:
      "Step-by-step workflow from defining housing scheme blocks and booking a plot to bank voucher confirmation and customer portal statements.",
    step: WORKFLOW_STEPS.map((step, index) => ({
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
    url: SITE_URL,
    description: "Every plot. Every rupee. Accounted for.",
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
