import { useEffect, useState } from "react";
import type { SectionId } from "@/content/site";

/** A thin band across the screen; the section crossing it is reported. */
const bands = {
  middle: "-50% 0px -50% 0px",
  header: "-4% 0px -95% 0px",
} as const;

export function useSectionAt(band: keyof typeof bands, initial: SectionId | null) {
  const [section, setSection] = useState(initial);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const crossing = entries.findLast((entry) => entry.isIntersecting);
        if (crossing) setSection(crossing.target.id as SectionId);
      },
      { rootMargin: bands[band] },
    );
    document.querySelectorAll("[data-section]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [band]);

  return section;
}
