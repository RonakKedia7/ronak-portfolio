import type { ReactNode } from "react";
import { sections, type SectionId } from "@/content/site";

type HeadingProps = { id: SectionId; heading?: ReactNode };
type Props = HeadingProps & { className?: string; children: ReactNode };

/** The section's number and heading. A custom heading keeps the title in the label. */
export function SectionHeading({ id, heading }: HeadingProps) {
  const { number, title } = sections.find((section) => section.id === id)!;
  return (
    <>
      <p aria-hidden="true" className="label section-number">
        {heading ? `${number} ${title}` : number}
      </p>
      <h2 id={`${id}-title`} className="section-heading">
        {heading ?? title}
      </h2>
    </>
  );
}

/** Shared frame: number, heading, spacing and the step in background light. */
export function Section({ id, className = "", heading, children }: Props) {
  return (
    <section id={id} data-section aria-labelledby={`${id}-title`} className={`section ${className}`}>
      <SectionHeading id={id} heading={heading} />
      {children}
    </section>
  );
}
