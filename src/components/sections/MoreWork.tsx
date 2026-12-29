import Image from "next/image";
import { BallStop } from "@/components/cricket/BallStop";
import { Crease } from "@/components/cricket/Crease";
import { ScorePreview } from "@/components/projects/ScorePreview";
import { Section } from "@/components/layout/Section";
import { SmartLink } from "@/components/ui/SmartLink";
import echoProfile from "@/assets/images/echo-profile.jpg";
import { projects } from "@/content/projects";

export function MoreWork() {
  return (
    <Section id="more-work" className="step-3">
      <Crease />
      <div className="panels">
        {/* Down the side margin, clear of the panels. */}
        <BallStop at={0.5} className="-top-28 left-[calc(var(--gutter)*-0.5-0.875rem)] w-7 max-md:hidden" />
        <BallStop at={0.55} className="bottom-12 left-[calc(var(--gutter)*-0.5-0.875rem)] w-7 max-md:hidden" />
        <BallStop className="-top-4 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
        <BallStop at={0.7} className="bottom-0 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
        <article aria-labelledby="scorehive-title" data-ball-light className="panel">
          <h3 id="scorehive-title" className="panel-title">
            ScoreHive
          </h3>
          <p>
            A mobile cricket scorer that handles strike rotation, extras,
            wicket credit and a 20-step undo.
          </p>
          <p className="label">React Native, Expo, Zustand</p>
          <SmartLink href={projects.scorehive.code} className="text-link self-start font-semibold">
            View the code<span className="sr-only"> for ScoreHive</span>
          </SmartLink>
          <ScorePreview />
        </article>
        <article aria-labelledby="echo-title" data-ball-light className="panel panel-echo">
          <div>
            <h3 id="echo-title" className="panel-title">
              Echo
            </h3>
            <p>A Twitter-style mobile app with posts, likes, comments, follows and alerts.</p>
            <p className="label">React Native, Expo, Express, MongoDB, Clerk</p>
            <SmartLink href={projects.echo.code} className="text-link self-start font-semibold">
              View the code<span className="sr-only"> for Echo</span>
            </SmartLink>
          </div>
          <Image src={echoProfile} alt="Echo profile screen with a cover photo, bio and two posts" sizes="(min-width: 768px) 16vw, 55vw" className="echo-screen" />
        </article>
      </div>
    </Section>
  );
}
