import type { ReactNode } from "react";
import { sections, type SectionId } from "@/content/site";

type Props = { id: SectionId; className?: string; heading?: ReactNode; children: ReactNode };

/** Shared frame: number, heading, spacing and the step in background light. */
export function Section({ id, className = "", heading, children }: Props) {
  const { number, title } = sections.find((section) => section.id === id)!;
  return (
    <section id={id} data-section aria-labelledby={`${id}-title`} className={`section ${className}`}>
      <p aria-hidden="true" className="label">
        {heading ? `${number} ${title}` : number}
      </p>
      <h2 id={`${id}-title`} className="section-heading">
        {heading ?? title}
      </h2>
      {children}
    </section>
  );
}
