import type { MetadataRoute } from "next";

// /robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.uwodb.indiesatwar.com/sitemap.xml",
  };
}
