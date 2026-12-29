import type { Metadata } from "next";
import { Entrances } from "@/components/ui/Entrances";
import { Header } from "@/components/layout/Header";
import { InlineScript } from "@/components/ui/InlineScript";
import { KeepPlace } from "@/components/ui/KeepPlace";
import { OverIndicator } from "@/components/layout/OverIndicator";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/deployment";
import { lightsOnScript } from "@/motion/scenes/lightsOn";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { MoreWork } from "@/components/sections/MoreWork";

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
