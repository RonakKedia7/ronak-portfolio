import type { Landing } from "./journey";
import { clamp } from "@/motion/utils/math";

/**
 * The marks the ball leaves. Each bounce stays on the ground where it happened,
 * and again on the pitch map beside the contact form (see PitchMap). Where the
 * ball lands along a line is chosen at random once a visit, and how short it
 * pitches depends on how fast it was moving, so two maps are rarely alike.
 */
type Bounce = { across: number; pace: number };

/** Kept while the site is open, also when another page is visited in between. */
const visit = { spots: [] as number[], bounces: new Map<number, Bounce>() };

/** A ball this fast, in screens a second, pitches as short as the map shows. */
const FASTEST = 1.8;

const PHONE = "(max-width: 767px)";

/** Picks where the ball lands along each line that allows it: data-vary holds a range for wide screens and one for phones. */
export function scatter(page: HTMLElement) {
  const phone = window.matchMedia(PHONE).matches;
  page.querySelectorAll<HTMLElement>("[data-vary]").forEach((line, index) => {
    const range = line.dataset.vary!.split(" ").map(Number);
    const [low, high] = phone ? range.slice(2) : range;
    const spot = (visit.spots[index] ??= Math.random());
    line.style.setProperty("--landed", `${(low + (high - low) * spot).toFixed(1)}%`);
  });
}

/** The pitch as drawn in PitchMap, seen from the bowler's end. */
const near = { y: 392, half: 128 };
const far = { y: 34, half: 62 };
/** A spot on the drawn pitch: `side` from -1 to 1, `along` from the near end (0) to the far end (1). */
function onPitch(side: number, along: number) {
  const shrink = near.half / far.half - 1;
  const scale = 1 / (1 + shrink * along);
  const depth = (1 - scale) / (1 - far.half / near.half);
  return { x: 160 + side * near.half * scale, y: near.y + (far.y - near.y) * depth, scale };
}

export function createPitch(page: HTMLElement, landings: Landing[]) {
  const map = page.querySelector<HTMLElement>(".pitch");
  const spots = map?.querySelector<SVGGElement>(".pitch-bounces");
  const count = map?.querySelector<HTMLElement>(".pitch-count");
  const width = page.clientWidth;

  function show(index: number, { across, pace }: Bounce) {
    const { mark } = landings[index];
    mark.dataset.marked = "";
    mark.style.setProperty("--skid", (1 + pace).toFixed(2));
    if (!map || !spots) return;
    const { x, y, scale } = onPitch((across - 0.5) * 1.6, 0.86 - 0.62 * pace);
    const spot = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
    spot.setAttribute("cx", x.toFixed(1));
    spot.setAttribute("cy", y.toFixed(1));
    spot.setAttribute("rx", (15 * scale).toFixed(1));
    spot.setAttribute("ry", (10 * scale).toFixed(1));
    spot.style.setProperty("--i", String(spots.childElementCount));
    spots.append(spot);
    map.dataset.bounced = "";
    if (count) count.textContent = visit.bounces.size === 1 ? "1 bounce" : `${visit.bounces.size} bounces`;
  }

  spots?.replaceChildren();
  visit.bounces.forEach((bounce, index) => index < landings.length && show(index, bounce));

  return {
    /** `speed` in screens a second. The first bounce on a line is the one that stays. */
    add(landing: Landing, speed: number) {
      const index = landings.indexOf(landing);
      if (index < 0 || visit.bounces.has(index)) return;
      const bounce = { across: clamp(landing.x / width), pace: clamp(speed / FASTEST) };
      visit.bounces.set(index, bounce);
      show(index, bounce);
    },
  };
}

export type Pitch = ReturnType<typeof createPitch>;
