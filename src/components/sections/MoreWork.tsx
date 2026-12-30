import { BallStop } from "@/components/cricket/BallStop";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChatPreview } from "@/components/projects/ChatPreview";
import { Crease } from "@/components/cricket/Crease";
import { Section } from "@/components/layout/Section";
import { projects } from "@/content/projects";

export function MoreWork() {
  const { vybe } = projects;
  return (
    <Section id="more-work" className="step-3">
      <Crease />
      <article id="vybe" aria-labelledby="vybe-title" className="vybe">
        <BallStop className="top-8 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
        <div>
          <h3 id="vybe-title" className="project-title">
            Vybe
          </h3>
          <p className="project-story mt-6">
            A social app with posts, 24-hour stories and live chat. Retrying a
            message never sends it twice, receipts show when it was delivered
            and read, and a brief connection drop doesn’t show you as offline.
          </p>
          <p className="label mt-6">React, Express, MongoDB, Socket.IO</p>
          <div className="actions">
            <ButtonLink href={vybe.live}>Open the app</ButtonLink>
            <ButtonLink href={vybe.code} outline>
              View the code
            </ButtonLink>
          </div>
        </div>
        <ChatPreview>
          {/* Beside the last message, which goes through as the ball arrives. */}
          <BallStop at={0.6} className="bottom-[24%] left-[calc(100%+0.75rem)] w-9 max-md:hidden" />
          <BallStop at={0.7} className="bottom-[26%] right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
        </ChatPreview>
      </article>
    </Section>
  );
}
