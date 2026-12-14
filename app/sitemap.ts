import type { MetadataRoute } from "next";

const BASE = "https://www.uwodb.indiesatwar.com";
const PAGES = ["ships", "skills", "ship_skills", "sailor_equipment", "equipment", "railways"];

// /sitemap.xml: the pages search engines should know about (submit it in Google Search Console)
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...PAGES.map((p) => ({ url: `${BASE}/db/${p}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
