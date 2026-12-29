import type { ReactNode } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "./ButtonLink";
import { Entrances } from "./Entrances";
import { Header } from "./Header";
import { Morph } from "./Morph";
import { SmartLink } from "./SmartLink";

type Props = {
  title: string;
  /** Title shared with other pages, for the move between them (see Morph). */
  morph?: string;
  summary: string;
  facts: { label: string; value: string }[];
  links: { label: string; href: string }[];
  accent?: "gold" | "pink";
  next: { name: string; href: string; morph?: string };
  /** The picture under the opening. */
  media: ReactNode;
  children: ReactNode;
};

/** Shared frame for a case study: opening, body, next project, contact line. */
export function CaseStudy({ title, morph, summary, facts, links, accent = "pink", next, media, children }: Props) {
  return (
    <>
      <Header />
      <Entrances />
      <main id="main" tabIndex={-1} className="case" data-accent={accent}>
        <header className="case-head">
          <Morph name={morph}>
            <h1 className="case-title">{title}</h1>
          </Morph>
          <p className="case-summary">{summary}</p>
          <div className="actions">
            {links.map(({ label, href }, index) => (
              <ButtonLink key={href} href={href} outline={index > 0}>
                {label}
              </ButtonLink>
            ))}
          </div>
          {media}
          <dl className="case-facts">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="label">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </header>
        {children}
        <nav aria-label="Next project" className="case-next">
          <SmartLink href={next.href}>
            <span className="label">Next project</span>
            <Morph name={next.morph}>
              <span className="project-title project-title-big">{next.name}</span>
            </Morph>
          </SmartLink>
        </nav>
      </main>
      <footer className="case-foot">
        <SmartLink href="/#work" className="text-link">
          All projects
        </SmartLink>
        <a href={`mailto:${site.email}`} className="text-link">
          {site.email}
        </a>
      </footer>
    </>
  );
}

export function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="case-section">
      <h2>{title}</h2>
      <div className="case-body">{children}</div>
    </section>
  );
}

/** Numbered steps, used where the order matters. */
export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="steps">
      {items.map(({ title, text }) => (
        <li key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Named parts, used where the order does not matter. */
export function Parts({ items }: { items: { title: string; text: string }[] }) {
  return (
    <dl className="parts">
      {items.map(({ title, text }) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
