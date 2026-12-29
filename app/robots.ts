import type { MetadataRoute } from "next";
import { launched, siteUrl } from "@/lib/deployment";

// Crawling stays open before launch so that crawlers can read the page's noindex tag.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(launched ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
