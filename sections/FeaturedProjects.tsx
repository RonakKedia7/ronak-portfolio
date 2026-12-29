import Image from "next/image";
import { BallStop } from "@/components/BallStop";
import { ButtonLink } from "@/components/ButtonLink";
import { ChatPreview } from "@/components/ChatPreview";
import { GoldRing } from "@/components/GoldRing";
import { Morph } from "@/components/Morph";
import { Section } from "@/components/Section";
import rksHome from "@/content/images/rks-home.jpg";
import rksPhone from "@/content/images/rks-phone.jpg";
import { goldRules, projects } from "@/content/projects";

const wideRing = { view: "0 0 1000 625", cx: 500, cy: 328, rx: 628, ry: 150, tilt: -12, width: 7 };
const phoneRing = { view: "0 0 230 392", cx: 115, cy: 150, rx: 158, ry: 50, tilt: -14, width: 4 };

export function FeaturedProjects() {
  const { rks, vybe } = projects;
  return (
    <Section id="work" className="step-2">
      <BallStop className="top-0 left-[58%] w-14 max-md:-top-6 max-md:w-12" />

      <article aria-labelledby="rks-title" className="rks" data-lit>
        {/* On large screens the picture is held while the ball goes round it (motion/ring.ts). */}
        <div className="rks-track">
          <div className="rks-pin">
            <BallStop scene="ring" />
            <div className="rks-stage">
              <GoldRing layer="back" {...wideRing} className="ring-wide max-md:hidden" />
              <GoldRing layer="back" {...phoneRing} className="md:hidden" />
              <div className="rks-screens">
                <Morph name="rks-screen">
                  <Image src={rksHome} alt="RKS Jewellers home page with retail and wholesale entrances" sizes="(min-width: 768px) 66vw, 1px" className="rks-wide" />
                </Morph>
                <Image src={rksPhone} alt="RKS Jewellers home page on a phone" sizes="(min-width: 768px) 18vw, 60vw" className="rks-phone" />
              </div>
              <GoldRing layer="front" {...wideRing} className="ring-wide max-md:hidden" />
              <GoldRing layer="front" {...phoneRing} className="md:hidden" />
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
          <p className="project-story">
            I approached a gold seller in Nepal, and their rules turned out to
            be the interesting part. I built the whole thing alone: storefront,
            backend, admin dashboard, database and deployment.
          </p>
          <BallStop className="top-[20%] left-[45%] w-10 max-md:left-auto max-md:right-[-1rem] max-md:w-4" />
        </div>
        <dl data-lit data-once className="rules">
          {goldRules.map(({ title, text }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
        {/* Down the margin beside the rules, where there is no room between them. */}
        <BallStop className="right-[calc(var(--gutter)*-0.5-0.75rem)] bottom-36 w-6 max-md:hidden lg:hidden" />
        <BallStop className="bottom-0 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 lg:hidden" />
      </article>

      <article aria-labelledby="vybe-title" className="vybe">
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
            <ButtonLink href={vybe.page}>Read the case study</ButtonLink>
            <ButtonLink href={vybe.live} outline>
              Open the app
            </ButtonLink>
          </div>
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
