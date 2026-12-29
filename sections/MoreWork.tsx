import Image from "next/image";
import { BallStop } from "@/components/BallStop";
import { ScorePreview } from "@/components/ScorePreview";
import { Section } from "@/components/Section";
import { SmartLink } from "@/components/SmartLink";
import echoProfile from "@/content/images/echo-profile.jpg";
import { projects } from "@/content/projects";

export function MoreWork() {
  return (
    <Section id="more-work" className="step-3">
      <BallStop at={0.5} className="top-0 left-[45%] w-12 max-md:-top-6" />
      <div className="panels">
        {/* Down the side margin, clear of the panels. */}
        <BallStop at={0.5} className="-top-28 left-[calc(var(--gutter)*-0.5-0.875rem)] w-7 max-md:hidden" />
        <BallStop at={0.55} className="bottom-12 left-[calc(var(--gutter)*-0.5-0.875rem)] w-7 max-md:hidden" />
        <BallStop className="-top-4 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
        <BallStop at={0.7} className="bottom-0 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
        <article aria-labelledby="scorehive-title" data-ball-light className="panel">
          <h3 id="scorehive-title" className="panel-title">
            ScoreHive <span className="tag">In progress</span>
          </h3>
          <p>
            A mobile cricket scorer I’m still building. It already handles
            strike rotation, extras, wicket credit and a 20-step undo.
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
      {/* Along the ground: the ball rolls the length of this line. */}
      <div data-ball-light className="ground">
        <BallStop at={0.86} land className="bottom-0 left-[2%] w-14 max-md:left-auto max-md:right-3 max-md:w-11" />
        <BallStop at={0.5} className="bottom-0 left-[78%] w-14 max-md:left-4 max-md:w-11" />
      </div>
    </Section>
  );
}
