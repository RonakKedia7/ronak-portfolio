"use client";

import { mainNav, type SectionId, site } from "@/content/site";
import { useSectionAt } from "@/hooks/useSectionAt";
import { Logo } from "@/components/ui/Logo";
import { PhoneMenu } from "./PhoneMenu";
import { SmartLink } from "@/components/ui/SmartLink";

/** `home` marks the page with the six sections, where the header reacts to scrolling. `clear` leaves out the bar. */
export function Header({ home = false, clear = false }: { home?: boolean; clear?: boolean }) {
  const current = useSectionAt("middle", home ? "home" : null);
  const behind = useSectionAt("header", home ? "home" : null);
  // The bar stays clear until the hero has mostly left the screen.
  const backdrop = !home ? (clear ? undefined : "none") : behind === "home" && current !== "home" ? "about" : behind;
  /** Section addresses are local on the homepage and lead back to it from elsewhere. */
  const to = (id: SectionId) => (home ? `#${id}` : `/#${id}`);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="header" data-behind={backdrop}>
        <SmartLink href={home ? "#home" : "/"} className="py-3">
          <span className="sr-only">Ronak Kedia, home</span>
          <Logo />
        </SmartLink>

        <nav aria-label="Main" className="header-nav">
          {mainNav.map(({ label, section, href, covers }) => (
            <SmartLink
              key={label}
              href={section ? to(section) : href}
              className="header-link"
              aria-current={current && covers.includes(current) ? "location" : undefined}
            >
              {label}
            </SmartLink>
          ))}
        </nav>

        <div className="header-phone">
          <SmartLink href={site.resume} className="px-2 py-3">
            Resume
          </SmartLink>
          <PhoneMenu current={current} home={home} to={to} />
        </div>
      </header>
    </>
  );
}
