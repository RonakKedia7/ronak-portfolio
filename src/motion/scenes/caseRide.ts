import gsap from "gsap";
import type { BallFrame, BallRenderer, TrailPoint } from "@/motion/ball/types";
import { createJourney, type Journey, type Landing } from "@/motion/effects/journey";
import { lightEverything } from "@/motion/effects/lighting";
import { chase, clamp } from "@/motion/utils/math";
import { createQuality } from "@/motion/utils/quality";
import { screenHeight } from "@/motion/utils/screen";
import { pointer, ripple, trailSeconds, travel } from "@/motion/utils/settings";
import { createStats } from "@/motion/utils/stats";
import { ballTurn } from "@/motion/ball/turn";
import { whenQuiet } from "@/motion/utils/whenQuiet";

/** How long gold takes to spread before the ball turns white on it. */
const GILDED_AFTER = 0.2;

/**
 * The ball on a case study. It waits beside the title, then follows the scroll
 * through the marks on the page (see BallStop) and lands on the last line.
 * Without WebGL, or with reduced motion, the drawn ball stays beside the title
 * and everything is lit.
 */
export function createCaseRide(main: HTMLElement): () => void {
  const slot = main.querySelector<HTMLElement>(".case-ball")!;
  const end = main.querySelector<HTMLElement>(".case-end")!;
  const root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lightEverything(main);
    return () => {};
  }

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const stats = createStats();
  const listeners = new AbortController();
  const listen = { signal: listeners.signal, passive: true };
  let alive = true;
  let awake = false;
  let renderer: BallRenderer | null = null;
  let journey: Journey | null = null;

  let width = 1;
  let height = 1;
  let home = { x: 0, y: 0, r: 1 };
  let endTop = 0;
  let travelled = window.scrollY;
  let gildedAt = -1;
  let aim = { x: 0, y: 0 };
  const lean = { x: 0, y: 0 };
  let trail: TrailPoint[] = [];
  const press = { amount: 0 };
  const spread = { x: 0, y: 0, r: 1, progress: 0 };
  const nowhere = { x: 0, y: -1e4 };
  const turn = new Float32Array(9);

  const quality = createQuality((level) => (level >= 3 ? showDrawnBall() : renderer?.setLevel(level)));

  function measure() {
    // A page kept in the background has no size.
    if (!renderer || main.clientWidth === 0) return;
    const scrolled = window.scrollY;
    const gap = slot.getBoundingClientRect();
    width = main.clientWidth;
    height = screenHeight("svh");
    const tallest = screenHeight("lvh");
    home = { x: gap.left + gap.width / 2, y: gap.top + scrolled + gap.height / 2, r: gap.width / 2 };
    endTop = end.getBoundingClientRect().top + scrolled;
    trail = [];
    renderer.resize(width, height, nowhere, tallest);
    journey = createJourney({ scroll: 0, ...home }, { height, tallest }, { ring: null, finish: null }, main);
    if (!journey) lightEverything(main);
    wake();
  }

  /** The ending is gold once the ball has landed on it; so is the header over it. */
  function gild(time: number) {
    const lit = end.dataset.lit === "true";
    if (!lit) gildedAt = -1;
    else if (gildedAt < 0) gildedAt = time;
    const now = !lit ? undefined : endTop - window.scrollY < 48 ? "header" : "page";
    if (root.dataset.gilded === now) return;
    if (now) root.dataset.gilded = now;
    else delete root.dataset.gilded;
  }

  function draw(time: number) {
    if (!renderer || !journey) return;
    const scroll = window.scrollY;
    const ball = journey.place(travelled);
    journey.lighting.update(travelled, ball.x, ball.y);
    gild(time);

    const seconds = trailSeconds[quality.state.level] ?? trailSeconds[2];
    const last = trail[trail.length - 1];
    if (!last || Math.hypot(ball.x - last.x, ball.y - last.y) > 0.5) trail.push({ ...ball, time });
    while (trail.length && time - trail[0].time > seconds) trail.shift();

    const resting = 1 - clamp(travelled / (height * 0.2));
    const spin = journey.roll(travelled);
    ballTurn(turn, lean.x * pointer.turn * resting, lean.y * pointer.turn * resting, spin);
    const frame: BallFrame = {
      width, height, time, ball, turn, spin, trail,
      stageTop: -scroll, ballTop: -scroll, rippleTop: -scroll,
      pinkFrom: gildedAt >= 0 && time - gildedAt > GILDED_AFTER ? endTop - scroll : 1e6,
      press: press.amount, glow: 1,
      floor: { y: home.y + home.r * 1.16, radius: home.r * 1.9, strength: 0.25 * resting },
      trailSeconds: seconds, contact: nowhere, arc: "drive", ripple: spread,
      swing: 0, swingFade: 1, flash: 0, dust: 0,
    };
    renderer.draw(frame);
  }

  function tick(time: number, delta: number) {
    if (!journey) return rest();
    const dt = Math.min(delta / 1000, 0.05);
    const goal = clamp(window.scrollY, journey.start, journey.end);
    const from = travelled;
    const leash = height * travel.leash;
    travelled = chase(clamp(travelled, goal - leash, goal + leash), goal, travel.follow, dt);
    if (Math.abs(travelled - goal) < 0.4) travelled = goal;
    if (Math.abs(travelled - from) < height * 0.3) {
      const crossed = journey.landings.find(({ at }) => at > Math.min(from, travelled) && at <= Math.max(from, travelled));
      if (crossed) bounce(crossed);
    }
    lean.x = chase(lean.x, aim.x, pointer.follow, dt);
    lean.y = chase(lean.y, aim.y, pointer.follow, dt);

    draw(time);
    quality.sample(delta);
    if (renderer) stats?.show(renderer.kind, quality.state, time);

    const settled = gildedAt < 0 || time - gildedAt > GILDED_AFTER * 2;
    const still = Math.abs(lean.x - aim.x) + Math.abs(lean.y - aim.y) < 0.002;
    if (travelled === goal && still && settled && trail.length === 0 && !gsap.isTweening(spread) && !gsap.isTweening(press)) rest();
  }

  function bounce({ x, y, r }: Landing) {
    Object.assign(spread, { x, y: y + r, r });
    gsap.fromTo(spread, { progress: 0 }, { progress: 1, duration: ripple.duration, ease: "none", overwrite: true });
    gsap.fromTo(press, { amount: ripple.squash }, { amount: 0, duration: 0.6, ease: "elastic.out(1, 0.45)", overwrite: true });
  }

  function wake() {
    if (awake || !alive || !renderer) return;
    awake = true;
    quality.restart();
    gsap.ticker.add(tick);
  }

  function rest() {
    awake = false;
    gsap.ticker.remove(tick);
  }

  window.addEventListener("scroll", wake, listen);
  window.addEventListener(
    "pointermove",
    (event) => {
      if (!finePointer.matches || window.scrollY > height) return;
      aim = { x: clamp((event.clientX - home.x) / width, -1, 1), y: clamp((event.clientY + window.scrollY - home.y) / height, -1, 1) };
      wake();
    },
    listen,
  );
  window.addEventListener(
    "pointerdown",
    (event) => {
      if (travelled > 4 || Math.hypot(event.clientX - home.x, event.clientY + window.scrollY - home.y) > home.r) return;
      gsap.fromTo(press, { amount: 1 }, { amount: 0, duration: 0.8, ease: "elastic.out(1, 0.4)", overwrite: true });
      wake();
    },
    listen,
  );
  const resized = new ResizeObserver(measure);
  resized.observe(main);
  document.fonts.ready.then(() => alive && measure());

  function showDrawnBall() {
    renderer?.destroy();
    renderer = null;
    journey = null;
    rest();
    delete main.dataset.ball;
    delete root.dataset.gilded;
    lightEverything(main);
  }

  async function loadBall() {
    try {
      const { createGlBall } = await import("@/motion/ball/glBall");
      if (!alive) return;
      renderer = createGlBall(document.body, showDrawnBall, "gold");
      travelled = window.scrollY;
      measure();
      renderer.warm();
      draw(gsap.ticker.time);
      main.dataset.ball = "gl";
    } catch {
      // No WebGL: the drawn ball stays where it is.
      if (alive) showDrawnBall();
    }
  }
  whenQuiet(() => alive && void loadBall(), listeners.signal);

  return () => {
    alive = false;
    listeners.abort();
    resized.disconnect();
    gsap.killTweensOf([press, spread]);
    rest();
    renderer?.destroy();
    renderer = null;
    stats?.remove();
    delete main.dataset.ball;
    delete root.dataset.gilded;
  };
}
