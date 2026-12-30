import type { Metadata } from "next";
import { Entrances } from "@/components/ui/Entrances";
import { Header } from "@/components/layout/Header";
import { InlineScript } from "@/components/ui/InlineScript";
import { KeepPlace } from "@/components/ui/KeepPlace";
import { OverIndicator } from "@/components/layout/OverIndicator";
import { StructuredData } from "@/components/ui/StructuredData";
import { homeData } from "@/lib/structuredData";
import { lightsOnScript } from "@/motion/scenes/lightsOn";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { Hero } from "@/components/sections/Hero";
import { MoreWork } from "@/components/sections/MoreWork";

export const metadata: Metadata = { alternates: { canonical: "/" } };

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
      <StructuredData data={homeData} />
    </>
  );
}
