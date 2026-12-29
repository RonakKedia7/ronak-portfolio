import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/deployment";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", projects.rks.page, projects.vybe.page].map((path) => ({ url: `${siteUrl}${path}` }));
}
