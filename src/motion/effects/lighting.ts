import { clamp } from "@/motion/utils/math";

/** The ball lights things up to this many pixels away, and less far on small screens. */
const REACH = { most: 520, least: 240, share: 0.6 } as const;

/** Scenes with data-once that have played. The page can be measured again without replaying them. */
const played = new WeakSet<Element>();

/**
 * Everything on the page that answers to the ball's position:
 * - [data-ball-light] knows where the ball is, through --bx, --by and --near;
 * - [data-lit] switches on when the ball arrives, once only with data-once.
 */
export function createLighting(page: HTMLElement, marks: HTMLElement[], arrivals: number[], screenHeight: number) {
  const scrolled = window.scrollY;
  const reach = clamp(window.innerWidth * REACH.share, REACH.least, REACH.most);
  const surfaces = [...page.querySelectorAll<HTMLElement>("[data-ball-light]")].map((element) => {
    const box = element.getBoundingClientRect();
    return { element, x: box.left, y: box.top + scrolled, w: box.width, h: box.height, shown: "" };
  });
  const areas = [...page.querySelectorAll<HTMLElement>("[data-lit]")].map((element) => {
    // The first mark inside, or the area's own top when the ball only passes by.
    const inside = marks.findIndex((mark) => element.contains(mark));
    const box = element.getBoundingClientRect();
    return {
      element,
      at: inside >= 0 ? arrivals[inside] : box.top + scrolled - screenHeight * 0.7,
      once: element.dataset.once !== undefined,
      on: undefined as boolean | undefined,
    };
  });

  return {
    /** `travelled` is the ball's place on its route; x and y are page pixels. */
    update(travelled: number, x: number, y: number) {
      for (const area of areas) {
        const on = travelled >= area.at - 60;
        if (on === area.on || (area.once && played.has(area.element))) continue;
        area.on = on;
        if (on && area.once) played.add(area.element);
        area.element.dataset.lit = String(on);
      }
      for (const surface of surfaces) {
        const bx = x - surface.x;
        const by = clamp(y - surface.y, -reach, surface.h + reach);
        const away = Math.hypot(Math.max(-bx, bx - surface.w, 0), Math.max(-by, by - surface.h, 0));
        const near = clamp(1 - away / reach);
        const next = `${near === 0 ? 0 : Math.round(bx)} ${Math.round(by)}`;
        if (next === surface.shown) continue;
        surface.shown = next;
        const { style } = surface.element;
        style.setProperty("--bx", `${bx.toFixed(0)}px`);
        style.setProperty("--by", `${by.toFixed(0)}px`);
        style.setProperty("--near", near.toFixed(3));
      }
    },
  };
}

export type Lighting = ReturnType<typeof createLighting>;

/** Without a travelling ball everything is simply lit. */
export function lightEverything(page: HTMLElement) {
  page.querySelectorAll<HTMLElement>("[data-lit]").forEach((area) => (area.dataset.lit = "true"));
  page.querySelectorAll<HTMLElement>("[data-ball-light]").forEach(({ style }) => {
    for (const name of ["--bx", "--by", "--near"]) style.removeProperty(name);
  });
}
