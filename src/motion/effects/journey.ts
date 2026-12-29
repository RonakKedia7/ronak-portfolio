import type { Point } from "@/motion/ball/types";
import type { Finish } from "@/motion/scenes/finish";
import { createLighting, type Lighting } from "./lighting";
import type { Ring } from "@/motion/scenes/ring";

/**
 * The ball's route down the page, from the end of the opening shot to the O in
 * the footer. Marks in the layout (see BallStop) set where it passes and how
 * large it is, so the route follows every screen size. Positions are page
 * pixels; progress along the route is the scroll position.
 *
 * Two marks stand for whole scenes: the gold ring and the last shot.
 */
type Placed = Point & { r: number };
type Key = Placed & {
  at: number;
  hop: number;
  /** Movement per scrolled pixel, where the curve must arrive or leave exactly. */
  slope?: Placed;
};
export type Landing = Placed & { at: number; mark: HTMLElement };

export type Journey = {
  start: number;
  end: number;
  lighting: Lighting;
  /** Where the ball touches the ground. */
  landings: Landing[];
  place(scroll: number): Placed;
  /** Roll in radians, a whole number of turns by the end. */
  roll(scroll: number): number;
};

const SAMPLES = 600;
/** How far the ball travels, in radii, for each radian of roll. */
const DRAG = 3.4;
const STILL: Placed = { x: 0, y: 0, r: 0 };
const WITH_SCREEN: Placed = { x: 0, y: 1, r: 0 };

/** Slopes for a smooth curve that never swings past its marks. */
function slopes(keys: Key[], value: "x" | "y" | "r"): number[] {
  const steps = keys.slice(1).map((next, i) => (next[value] - keys[i][value]) / (next.at - keys[i].at));
  return keys.map((key, i) => {
    if (key.slope) return key.slope[value];
    const before = steps[i - 1];
    const after = steps[i];
    if (before === undefined || after === undefined || before * after <= 0) return 0;
    return (2 * before * after) / (before + after);
  });
}

export function createJourney(
  from: { scroll: number } & Placed,
  screen: { height: number; tallest: number },
  scenes: { ring: Ring | null; finish: Finish | null },
  page: HTMLElement,
): Journey | null {
  const { ring, finish } = scenes;
  const marks = [...page.querySelectorAll<HTMLElement>("[data-stop]")].filter((mark) => {
    if (mark.dataset.scene === "ring") return ring !== null;
    if (mark.dataset.scene === "finish") return finish !== null;
    return mark.getClientRects().length > 0;
  });
  if (marks.length < 2) return null;

  const scrolled = window.scrollY;
  const lastScroll = document.documentElement.scrollHeight - screen.tallest - 32;
  const keys: Key[] = [{ x: from.x, y: from.y, r: from.r, at: from.scroll, hop: 0 }];
  const landings: Landing[] = [];
  const arrivals: number[] = [];
  const add = (key: Key) => {
    keys.push({ ...key, at: Math.max(key.at, keys[keys.length - 1].at + 1) });
  };

  marks.forEach((mark, index) => {
    if (ring && mark.dataset.scene === "ring") {
      const inn = ring.place(ring.start);
      add({ x: inn.x, y: ring.start + inn.y, r: inn.r, at: ring.start, hop: 0, slope: WITH_SCREEN });
      arrivals.push(ring.start);
      add({ x: inn.x, y: ring.end + inn.y, r: inn.r, at: ring.end, hop: 0, slope: WITH_SCREEN });
      return;
    }
    if (finish && mark.dataset.scene === "finish") {
      const r = finish.radius;
      add({ ...finish.meet, r, at: finish.at, hop: 0, slope: STILL });
      arrivals.push(finish.at);
      // Out of sight above the screen, until the page scrolls on.
      add({ x: finish.exit.x, y: finish.at - r * 6, r, at: finish.at + 1, hop: 0, slope: WITH_SCREEN });
      return;
    }
    const box = mark.getBoundingClientRect();
    const y = box.top + scrolled + box.height / 2;
    const last = index === marks.length - 1;
    const wanted = last ? lastScroll : y - Number(mark.dataset.stop) * screen.height;
    const latest = lastScroll - (marks.length - 1 - index);
    add({ x: box.left + box.width / 2, y, r: box.width / 2, at: Math.min(wanted, latest), hop: Number(mark.dataset.hop ?? 0) });
    const key = keys[keys.length - 1];
    arrivals.push(key.at);
    if (mark.dataset.land !== undefined) landings.push({ ...key, mark });
  });

  const at = keys.map((key) => key.at);
  const slope = { x: slopes(keys, "x"), y: slopes(keys, "y"), r: slopes(keys, "r") };
  const start = at[0];
  const end = at[at.length - 1];

  function place(scroll: number): Placed {
    const s = Math.min(Math.max(scroll, start), end);
    if (ring && s > ring.start && s < ring.end) {
      const on = ring.place(s);
      return { x: on.x, y: on.y + s, r: on.r };
    }
    let i = 0;
    while (i < keys.length - 2 && s > at[i + 1]) i++;
    const span = at[i + 1] - at[i];
    const t = (s - at[i]) / span;
    const u = 1 - t;
    const along = (k: "x" | "y" | "r") =>
      (1 + 2 * t) * u * u * keys[i][k] +
      t * u * u * span * slope[k][i] +
      t * t * (3 - 2 * t) * keys[i + 1][k] -
      t * t * u * span * slope[k][i + 1];
    return { x: along("x"), y: along("y") - keys[i].hop * 4 * t * u, r: along("r") };
  }

  // Distance covered, so the ball rolls faster where it moves faster.
  const rolled = new Float32Array(SAMPLES + 1);
  let before = place(start);
  for (let i = 1; i <= SAMPLES; i++) {
    const here = place(start + ((end - start) * i) / SAMPLES);
    rolled[i] = rolled[i - 1] + Math.hypot(here.x - before.x, here.y - before.y) / (here.r * DRAG);
    before = here;
  }
  const total = rolled[SAMPLES];
  const whole = (Math.max(Math.round(total / (2 * Math.PI)), 1) * 2 * Math.PI) / (total || 1);

  return {
    start,
    end,
    lighting: createLighting(page, marks, arrivals, screen.height),
    landings,
    place,
    roll(scroll) {
      const t = ((Math.min(Math.max(scroll, start), end) - start) / (end - start)) * SAMPLES;
      const i = Math.min(Math.floor(t), SAMPLES - 1);
      return (rolled[i] + (rolled[i + 1] - rolled[i]) * (t - i)) * whole;
    },
  };
}
