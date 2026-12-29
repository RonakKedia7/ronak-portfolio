"use client";

import { useEffect } from "react";
import { createCaseRide } from "@/motion/caseRide";

/** Starts the ball on the case study it is placed in. */
export function CaseRide({ target }: { target: string }) {
  useEffect(() => createCaseRide(document.querySelector<HTMLElement>(target)!), [target]);
  return null;
}
