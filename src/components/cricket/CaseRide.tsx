"use client";

import { useEffect, useLayoutEffect } from "react";
import { createCaseRide } from "@/motion/scenes/caseRide";

/** Starts the ball on the case study it is placed in. */
export function CaseRide({ target }: { target: string }) {
  // The ring waits for the ball. Decided before the page is first seen, so it never shows and then vanishes.
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = document.querySelector<HTMLElement>(`${target} .case-stage`);
    if (stage) stage.dataset.lit = "false";
  }, [target]);
  useEffect(() => createCaseRide(document.querySelector<HTMLElement>(target)!), [target]);
  return null;
}
