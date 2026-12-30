"use client";

import { useEffect } from "react";

const RISING = [
  ".section-heading", ".lead", ".about-statement", ".project-title", ".project-story", ".project-text .actions",
  ".scorehigh .label", ".scorehigh .actions", ".player-card dl > div", ".vybe .label", ".vybe .actions", ".entries li", ".figures li", ".skills > div",
  ".form-intro", ".form", ".case-statement", ".case-prose > *", ".price-sum", ".rate",
].join(",");

/**
 * Text rises a little as it comes into view, once. Only things still below the
 * screen are ever hidden, and only once this script is there to show them.
 */
export function Entrances() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>(RISING)].filter(
      (element) =>
        element.dataset.rise === undefined &&
        !element.closest(".six-front") &&
        element.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        // Things that arrive together follow each other closely.
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, index) => {
            const element = target as HTMLElement;
            element.style.setProperty("--wait", `${Math.min(index, 5) * 60}ms`);
            element.dataset.rise = "in";
            observer.unobserve(element);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const element of waiting) {
      element.dataset.rise = "wait";
      observer.observe(element);
    }
    return () => {
      observer.disconnect();
      for (const element of waiting) element.dataset.rise = "in";
    };
  }, []);
  return null;
}
