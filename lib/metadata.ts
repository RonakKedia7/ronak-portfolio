import type { Metadata } from "next";
import { site } from "@/content/site";

/** Title, description and sharing details for an inner page. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "article", siteName: site.name, title: `${title} | ${site.name}`, description, url: path, locale: "en_IN" },
  };
}
