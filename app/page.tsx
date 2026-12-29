import type { Metadata } from "next";
import { Entrances } from "@/components/Entrances";
import { Header } from "@/components/Header";
import { InlineScript } from "@/components/InlineScript";
import { KeepPlace } from "@/components/KeepPlace";
import { OverIndicator } from "@/components/OverIndicator";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/deployment";
import { lightsOnScript } from "@/motion/lightsOn";
import { About } from "@/sections/About";
import { Contact } from "@/sections/Contact";
import { Experience } from "@/sections/Experience";
import { FeaturedProjects } from "@/sections/FeaturedProjects";
import { Hero } from "@/sections/Hero";
import { MoreWork } from "@/sections/MoreWork";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  jobTitle: "Full-stack developer",
  affiliation: { "@type": "CollegeOrUniversity", name: "National Institute of Technology Rourkela" },
  sameAs: site.profiles.map((profile) => profile.href),
};

export default function Home() {
  return (
    <>
      <InlineScript html={lightsOnScript} />
      <Header home />
      <Entrances />
      <KeepPlace />
      <OverIndicator />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <FeaturedProjects />
        <MoreWork />
        <Experience />
        <Contact />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
