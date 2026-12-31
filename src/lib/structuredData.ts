import portrait from "@/assets/images/ronak-kedia.webp";
import { education, skills } from "@/content/experience";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/deployment";

/**
 * Tells search engines that this site, the GitHub, LinkedIn and LeetCode
 * profiles and the case study all belong to one person.
 * https://developers.google.com/search/docs/appearance/structured-data/profile-page
 */
const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  alternateName: site.username,
  url: siteUrl,
  image: `${siteUrl}${portrait.src}`,
  description: site.description,
  jobTitle: "Full-stack developer",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "National Institute of Technology Rourkela",
    alternateName: education.place,
    url: "https://www.nitrkl.ac.in",
  },
  knowsAbout: skills.flatMap(({ items }) => items),
  sameAs: site.profiles.map(({ href }) => href),
};

export const homeData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "ProfilePage", "@id": `${siteUrl}/#profile`, url: siteUrl, name: site.title, inLanguage: "en", isPartOf: { "@id": websiteId }, mainEntity: { "@id": personId } },
    person,
    { "@type": "WebSite", "@id": websiteId, url: siteUrl, name: site.title, alternateName: site.name, inLanguage: "en", publisher: { "@id": personId } },
  ],
};

/** An inner page about a project: who made it, and where it sits on the site. */
export function projectPageData(name: string, description: string, path: string) {
  const url = `${siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url, url, name, description, inLanguage: "en", isPartOf: { "@id": websiteId }, author: { "@type": "Person", "@id": personId, name: site.name, url: siteUrl } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: siteUrl },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
