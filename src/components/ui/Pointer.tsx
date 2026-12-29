"use client";

import { useEffect, useRef } from "react";
import { createPointer } from "@/motion/effects/pointer";

/** The seam of a cricket ball as a ring around the mouse pointer. Shown only for a mouse (motion/effects/pointer.ts). */
export function Pointer() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    let stop: (() => void) | undefined;
    const start = () => {
      stop?.();
      stop = mouse.matches ? createPointer(ring.current!) : undefined;
    };
    start();
    mouse.addEventListener("change", start);
    return () => {
      mouse.removeEventListener("change", start);
      stop?.();
    };
  }, []);

  return (
    <div ref={ring} aria-hidden="true" data-shown="false" className="pointer">
      {/* The seam's line with a row of stitches on each side, over a faint outline. */}
      <svg viewBox="-20 -20 40 40" fill="none">
        <circle r="15" className="pointer-edge" />
        <circle r="15" />
        <circle r="17.2" pathLength="26" className="pointer-stitches" />
        <circle r="12.8" pathLength="26" className="pointer-stitches" />
      </svg>
    </div>
  );
}
