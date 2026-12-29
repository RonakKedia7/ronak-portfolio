import type { Point } from "@/ball/types";

/**
 * The ball's route down the page, from the end of the opening shot to the O in
 * the footer. Marks in the layout (see BallStop) set where it passes and how
 * large it is, so the route follows every screen size. Positions are page
 * pixels; progress along the route is the scroll position.
 */
type Key = Point & { r: number; at: number; hop: number };

export type Journey = {
  start: number;
  end: number;
  /** Page position where the ball turns white. */
  pinkFrom: number;
  place(scroll: number): Point & { r: number };
  /** Roll in radians, a whole number of turns by the end. */
  roll(scroll: number): number;
  light(scroll: number): void;
};

const SAMPLES = 600;
/** How far the ball travels, in radii, for each radian of roll. */
const DRAG = 3.4;

/** Slopes for a smooth curve that never swings past its marks. */
function slopes(at: number[], value: number[]): number[] {
  const steps = at.slice(1).map((next, i) => (value[i + 1] - value[i]) / (next - at[i]));
  return at.map((_, i) => {
    const before = steps[i - 1];
    const after = steps[i];
    if (before === undefined || after === undefined || before * after <= 0) return 0;
    return (2 * before * after) / (before + after);
  });
}

export function createJourney(
  from: { scroll: number } & Point & { r: number },
  screen: { height: number; tallest: number },
): Journey | null {
  const marks = [...document.querySelectorAll<HTMLElement>("[data-stop]")].filter(
    (mark) => mark.getClientRects().length > 0,
  );
  if (marks.length < 2) return null;

  const scrolled = window.scrollY;
  const lastScroll = document.documentElement.scrollHeight - screen.tallest;
  const keys: Key[] = [{ x: from.x, y: from.y, r: from.r, at: from.scroll, hop: 0 }];
  marks.forEach((mark, index) => {
    const box = mark.getBoundingClientRect();
    const y = box.top + scrolled + box.height / 2;
    const last = index === marks.length - 1;
    const wanted = last ? lastScroll - 32 : y - Number(mark.dataset.stop) * screen.height;
    keys.push({
      x: box.left + box.width / 2,
      y,
      r: box.width / 2,
      at: Math.max(Math.min(wanted, lastScroll - 32 - (marks.length - 1 - index)), keys[index].at + 1),
      hop: Number(mark.dataset.hop ?? 0),
    });
  });

  const at = keys.map((key) => key.at);
  const slope = {
    x: slopes(at, keys.map((key) => key.x)),
    y: slopes(at, keys.map((key) => key.y)),
    r: slopes(at, keys.map((key) => key.r)),
  };
  const start = at[0];
  const end = at[at.length - 1];

  function place(scroll: number) {
    const s = Math.min(Math.max(scroll, start), end);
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

  const lights = [...document.querySelectorAll<HTMLElement>("[data-lit]")].map((area) => ({
    area,
    // The first mark inside, or the area's own top when the ball only passes by.
    at: at[1 + marks.findIndex((mark) => area.contains(mark))] ?? 0,
    on: undefined as boolean | undefined,
  }));
  for (const light of lights) {
    if (marks.some((mark) => light.area.contains(mark))) continue;
    light.at = light.area.getBoundingClientRect().top + scrolled - screen.height * 0.6;
  }

  const contact = document.getElementById("contact");
  return {
    start,
    end,
    pinkFrom: contact ? contact.getBoundingClientRect().top + scrolled : Infinity,
    place,
    roll(scroll) {
      const t = ((Math.min(Math.max(scroll, start), end) - start) / (end - start)) * SAMPLES;
      const i = Math.min(Math.floor(t), SAMPLES - 1);
      return (rolled[i] + (rolled[i + 1] - rolled[i]) * (t - i)) * whole;
    },
    light(scroll) {
      for (const light of lights) {
        const on = scroll >= light.at - 60;
        if (on === light.on) continue;
        light.on = on;
        light.area.dataset.lit = String(on);
      }
    },
  };
}

/** Without a travelling ball everything is simply lit. */
export function lightEverything() {
  document.querySelectorAll<HTMLElement>("[data-lit]").forEach((area) => (area.dataset.lit = "true"));
}
