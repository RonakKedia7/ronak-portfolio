"use client";

import { useRef } from "react";
import { mainNav, sections, site } from "@/content/site";
import { useSectionAt } from "@/lib/useSectionAt";
import { Logo } from "./Logo";
import { SmartLink } from "./SmartLink";

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d={open ? "M4 4l16 16M20 4L4 20" : "M2 8h20M2 16h20"} />
    </svg>
  );
}

/** `home` marks the page with the six sections, where the header reacts to scrolling. `clear` leaves out the bar. */
export function Header({ home = false, clear = false }: { home?: boolean; clear?: boolean }) {
  const menu = useRef<HTMLDialogElement>(null);
  const current = useSectionAt("middle", home ? "home" : null);
  const behind = useSectionAt("header", home ? "home" : null);
  // The bar stays clear until the hero has mostly left the screen.
  const backdrop = !home ? (clear ? undefined : "none") : behind === "home" && current !== "home" ? "about" : behind;
  const number = sections.find((section) => section.id === current)?.number;
  /** Section addresses are local on the homepage and lead back to it from elsewhere. */
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);
  const close = () => menu.current?.close();

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="header" data-behind={backdrop}>
        <div className="flex items-center gap-4">
          <SmartLink href={home ? "#home" : "/"} className="py-3">
            <span className="sr-only">Ronak Kedia, home</span>
            <Logo />
          </SmartLink>
          {home && (
            <span aria-hidden="true" className="label lg:hidden">
              {number}
            </span>
          )}
        </div>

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
          <button type="button" aria-haspopup="dialog" aria-label="Open menu" className="icon-button" onClick={() => menu.current?.showModal()}>
            <MenuIcon open={false} />
          </button>
        </div>
      </header>

      <dialog ref={menu} aria-label="Menu" className="menu">
        <div className="flex h-18 items-center justify-between">
          <Logo />
          <button type="button" aria-label="Close menu" className="icon-button" onClick={close}>
            <MenuIcon open />
          </button>
        </div>
        <nav aria-label="Menu" className="menu-list">
          {sections.map(({ id, number, title }) => (
            <SmartLink key={id} href={to(id)} onClick={close} aria-current={id === current ? "location" : undefined}>
              <span aria-hidden="true" className="label">
                {number}
              </span>
              {title}
            </SmartLink>
          ))}
        </nav>
        <a href={`mailto:${site.email}`} className="text-link self-start">
          {site.email}
        </a>
      </dialog>
    </>
  );
}
