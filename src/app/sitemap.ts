import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://plotly.pk";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-04");
  return [
    {
      url: `${SITE_URL}/en`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          ur: `${SITE_URL}/ur`,
        },
      },
    },
    {
      url: `${SITE_URL}/ur`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${SITE_URL}/en`,
          ur: `${SITE_URL}/ur`,
        },
      },
    },
    {
      url: `${SITE_URL}/llms.txt`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];
}
