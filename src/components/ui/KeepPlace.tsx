"use client";

import { useEffect } from "react";

/**
 * Coming back from a case study should return to where the visitor was. With
 * "#work" still in the address, the router goes to that heading instead, so
 * the address loses it as a project opens.
 */
export function KeepPlace() {
  useEffect(() => {
    const leave = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a[href^="/work/"]');
      if (!link || !location.hash || event.metaKey || event.ctrlKey || event.shiftKey) return;
      history.replaceState(history.state, "", location.pathname + location.search);
    };
    document.addEventListener("click", leave, true);
    return () => document.removeEventListener("click", leave, true);
  }, []);
  return null;
}
