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
      <div className="panel-lane">
        {/* Down the side margin, clear of the panel. */}
        <BallStop at={0.5} className="-top-28 left-[calc(var(--gutter)*-0.5-0.875rem)] w-7 max-md:hidden" />
        <BallStop at={0.55} className="bottom-12 left-[calc(var(--gutter)*-0.5-0.875rem)] w-7 max-md:hidden" />
        <BallStop className="-top-4 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
        <BallStop at={0.7} className="bottom-0 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
        <article id="vybe" aria-labelledby="vybe-title" data-ball-light className="panel">
          <div className="panel-text">
            <h3 id="vybe-title" className="panel-title">
              Vybe
            </h3>
            <p>
              A social app with posts, 24-hour stories and live chat. Retrying a
              message never sends it twice, receipts show when it was delivered
              and read, and a brief connection drop doesn’t show you as offline.
            </p>
            <p className="label">React, Express, MongoDB, Socket.IO</p>
            <div className="actions">
              <ButtonLink href={vybe.live}>Open the app</ButtonLink>
              <ButtonLink href={vybe.code} outline>
                View the code
              </ButtonLink>
            </div>
          </div>
          <ChatPreview />
        </article>
      </div>
    </Section>
  );
}
