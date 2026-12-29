"use client";

import { sections } from "@/content/site";
import { useSectionAt } from "@/hooks/useSectionAt";

/** Six dots, one per ball of the over. An extra way to move, never the only one. */
export function OverIndicator() {
  const current = useSectionAt("middle", "home");
  const reached = sections.findIndex((section) => section.id === current);
  return (
    <nav aria-label="Sections" className="over" data-tone={current === "contact" ? "pink" : "dark"}>
      <ol>
        {sections.map(({ id, title }, index) => (
          <li key={id}>
            <a
              href={`#${id}`}
              data-bowled={index <= reached}
              aria-current={id === current ? "location" : undefined}
            >
              <span className="over-dot" />
              <span className="over-name">{title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
