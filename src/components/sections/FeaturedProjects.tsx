import Image from "next/image";
import { BallStop } from "@/components/cricket/BallStop";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChatPreview } from "@/components/projects/ChatPreview";
import { Crease } from "@/components/cricket/Crease";
import { GoldRing, rings } from "@/components/cricket/GoldRing";
import { Morph } from "@/components/ui/Morph";
import { Section } from "@/components/layout/Section";
import rksHome from "@/assets/images/rks-home.jpg";
import rksPhone from "@/assets/images/rks-phone.jpg";
import { projects } from "@/content/projects";

export function FeaturedProjects() {
  const { rks, vybe } = projects;
  return (
    <Section id="work" className="step-2">
      <Crease />

      <article aria-labelledby="rks-title" className="rks" data-lit>
        {/* On large screens and upright phones the picture is held while the ball goes round it (motion/scenes/ring.ts). */}
        <div className="rks-track">
          <div className="rks-pin">
            <BallStop scene="ring" />
            <div className="rks-stage">
              <GoldRing layer="back" {...rings.wide} className="ring-wide max-md:hidden" />
              <GoldRing layer="back" {...rings.phone} className="md:hidden" />
              <Morph name="rks-picture">
                <div className="rks-screens">
                  <Image src={rksHome} alt="RKS Jewellers home page with retail and wholesale entrances" sizes="(min-width: 768px) 66vw, 1px" className="rks-wide" />
                  <Image src={rksPhone} alt="RKS Jewellers home page on a phone" sizes="(min-width: 768px) 18vw, 60vw" className="rks-phone" />
                </div>
              </Morph>
              <GoldRing layer="front" {...rings.wide} className="ring-wide max-md:hidden" />
              <GoldRing layer="front" {...rings.phone} className="md:hidden" />
              {/* The right-hand end of the ring, where the picture is not held in place. */}
              <BallStop at={0.5} className="unheld top-[27%] left-[108%] w-14 max-md:top-[calc(28.5%-1rem)] max-md:left-[calc(116.5%-1rem)] max-md:w-8" />
            </div>
          </div>
        </div>
        <div className="project-text">
          <div>
            <h3 id="rks-title" className="project-title">
              RKS Jewellers
            </h3>
            <div className="actions">
              <ButtonLink href={rks.page}>Read the case study</ButtonLink>
              <ButtonLink href={rks.live} outline>
                Visit the shop
              </ButtonLink>
            </div>
          </div>
          <div className="project-story">
            <p>
              I approached a gold seller in Nepal, and their rules turned out
              to be the interesting part. I built the whole thing alone:
              storefront, backend, admin dashboard, database and deployment.
            </p>
            <p className="label mt-6">Next.js, TypeScript, Express, MongoDB</p>
          </div>
          <BallStop className="top-[20%] left-[45%] w-10 max-md:left-auto max-md:right-[-1rem] max-md:w-4" />
          {/* Tablets: below the text before it crosses to the other side. */}
          <BallStop className="-bottom-8 left-[45%] w-10 max-md:hidden lg:hidden" />
        </div>
        {/* Down the margin beside the story, where there is no room between the text. */}
        <BallStop className="right-[calc(var(--gutter)*-0.5-0.5rem)] bottom-0 w-4 md:hidden" />
      </article>

      <article id="vybe" aria-labelledby="vybe-title" className="vybe">
        <BallStop at={0.5} className="-top-24 left-[30%] w-10 max-lg:left-[88%] max-md:-top-24 max-md:left-[56%] max-md:w-12" />
        <BallStop className="top-28 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
        <div>
          <Morph name="vybe-title">
            <h3 id="vybe-title" className="project-title project-title-big">
              Vybe
            </h3>
          </Morph>
          <p className="project-story mt-8">
            A social app with posts, 24-hour stories and live chat. Messages
            arrive without a refresh, and a brief connection drop doesn’t show
            you as offline.
          </p>
          <p className="label mt-6">React, Express, MongoDB, Socket.IO</p>
          <div className="actions">
            <ButtonLink href={vybe.live}>Open the app</ButtonLink>
            <ButtonLink href={vybe.code} outline>
              View the code
            </ButtonLink>
          </div>
          <p className="caption">The first visit can take a minute while the server wakes.</p>
        </div>
        <ChatPreview>
          <BallStop at={0.55} className="-top-5 right-[-1rem] w-4 md:right-[-4rem] md:w-8 lg:hidden" />
          <BallStop at={0.52} className="top-[42%] left-1/2 ml-[-1.25rem] w-10 max-md:ml-[-0.75rem] max-md:w-6" />
          <BallStop className="bottom-[-4.5rem] right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
          {/* Clear of the caption before it turns towards the next section. */}
          <BallStop className="bottom-[-9rem] left-1/2 ml-[-1.25rem] w-10 max-lg:hidden" />
        </ChatPreview>
      </article>
    </Section>
  );
}
