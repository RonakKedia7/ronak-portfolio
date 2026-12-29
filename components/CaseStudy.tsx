import type { ReactNode } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "./ButtonLink";
import { Header } from "./Header";
import { SmartLink } from "./SmartLink";

type Props = {
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
  links: { label: string; href: string }[];
  accent?: "gold" | "pink";
  next: { name: string; href: string };
  children: ReactNode;
};

/** Shared frame for a case study: opening, body, next project, contact line. */
export function CaseStudy({ title, summary, facts, links, accent = "pink", next, children }: Props) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="case" data-accent={accent}>
        <header className="case-head">
          <h1 className="case-title">{title}</h1>
          <p className="case-summary">{summary}</p>
          <div className="actions">
            {links.map(({ label, href }, index) => (
              <ButtonLink key={href} href={href} outline={index > 0}>
                {label}
              </ButtonLink>
            ))}
          </div>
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
            <span className="project-title project-title-big">{next.name}</span>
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
