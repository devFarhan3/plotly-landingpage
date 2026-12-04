import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Plotly — Plot & Housing Society Software",
    short_name: "Plotly",
    description:
      "Every plot. Every rupee. Accounted for. Track plots, bookings, installments, bank-confirmed vouchers, refunds, and buyer portals.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F3FF",
    theme_color: "#1B1553",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
