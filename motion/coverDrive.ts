import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createFlatBall } from "@/ball/flatBall";
import type { BallFrame, BallRenderer, Point, TrailPoint } from "@/ball/types";
import { createQuality } from "./quality";
import { drive, letterWidth, pointer, trailSeconds } from "./settings";
import { createStats } from "./stats";
import { ballTurn } from "./turn";

gsap.registerPlugin(ScrollTrigger);

type Elements = {
  track: HTMLElement;
  stage: HTMLElement;
  copy: HTMLElement;
  wash: HTMLElement;
  name: HTMLElement;
  word: HTMLElement;
  slot: HTMLElement;
};

const clamp = (value: number, low = 0, high = 1) => Math.min(Math.max(value, low), high);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
/** Frame-rate independent smoothing. */
const chase = (from: number, to: number, speed: number, dt: number) => mix(to, from, Math.exp(-speed * dt));

function curve(a: Point, b: Point, c: Point, d: Point, t: number): Point {
  const u = 1 - t;
  const at = (k: "x" | "y") => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
  return { x: at("x"), y: at("y") };
}

/**
 * Ball 0.1. Scrolling lifts the ball out of the name; past a set point the
 * strike plays by itself. Scrolling back up rewinds it into the name.
 */
export function createCoverDrive(el: Elements): () => void {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  let stop = start(el, calm.matches);
  const restart = () => {
    stop();
    stop = start(el, calm.matches);
  };
  calm.addEventListener("change", restart);
  return () => {
    calm.removeEventListener("change", restart);
    stop();
  };
}

/** With `calm` set, the ball stays in the name and nothing follows the scroll. */
function start(el: Elements, calm: boolean): () => void {
  const { track, stage, copy, wash, name, word, slot } = el;
  const params = new URLSearchParams(window.location.search);
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const stats = createStats();
  const listeners = new AbortController();
  const listen = { signal: listeners.signal, passive: true };
  let alive = true;

  // ---- Measurements, in pixels inside the stage ----
  let width = 1;
  let height = 1;
  let home = { x: 0, y: 0, r: 1 };
  let text = { left: 0, top: 0, width: 1 };
  let contact: Point = { x: 0, y: 0 };

  // ---- Live values ----
  let target = 0;
  let approach = 0;
  let struck = false;
  let awake = false;
  let yaw = 0;
  let pitch = 0;
  let aim = { yaw: 0, pitch: 0 };
  let trail: TrailPoint[] = [];
  const press = { amount: 0 };
  const hit = { drop: 0, swing: 0, fade: 0, flash: 0, fly: 0, dust: 0, squeeze: 0, wash: 0 };

  const strike = gsap
    .timeline({ paused: true })
    .fromTo(hit, { swing: 0 }, { swing: 1, duration: drive.swing, ease: "sine.inOut" }, 0)
    .fromTo(hit, { drop: 0 }, { drop: 1, duration: drive.contact, ease: "power1.in" }, 0)
    .fromTo(hit, { fly: 0 }, { fly: 1, duration: drive.flight, ease: "power1.out" }, drive.contact)
    .fromTo(hit, { dust: 0 }, { dust: 1, duration: drive.dust, ease: "none" }, drive.contact)
    .fromTo(hit, { wash: 0 }, { wash: 1, duration: drive.wash, ease: "power2.out" }, drive.contact)
    .fromTo(hit, { flash: 0 }, { flash: 1, duration: 0.04, ease: "none" }, drive.contact)
    .to(hit, { flash: 0, duration: drive.flash, ease: "power1.out" }, drive.contact + 0.04)
    .fromTo(hit, { squeeze: 0 }, { squeeze: 1, duration: drive.squeeze, ease: "power2.out" }, drive.contact)
    .to(hit, { squeeze: 0, duration: drive.spring, ease: "elastic.out(1, 0.42)" }, drive.contact + drive.squeeze)
    .fromTo(hit, { fade: 0 }, { fade: 1, duration: drive.arcFade, ease: "none" }, drive.swing * 0.8);

  let renderer: BallRenderer = createFlatBall(slot);
  const quality = createQuality((level) => {
    if (level >= 3) useFlatBall();
    else renderer.setLevel(level);
  });

  function measure() {
    const frame = stage.getBoundingClientRect();
    const letters = word.getBoundingClientRect();
    const gap = slot.getBoundingClientRect();
    width = stage.clientWidth;
    height = stage.clientHeight;
    home = { x: gap.left - frame.left + gap.width / 2, y: gap.top - frame.top + gap.height / 2, r: gap.width / 2 };
    text = { left: letters.left - frame.left, top: letters.top - frame.top, width: letters.width };
    contact = { x: width * 0.54, y: height * 0.725 };
    trail = [];
    renderer.resize(width, height, contact);
  }

  // ---- One picture ----
  const turn = new Float32Array(9);
  const frame: BallFrame = {
    width: 1, height: 1, stageTop: 0, time: 0,
    ball: { x: 0, y: 0, r: 1 }, turn, spin: 0, press: 0, glow: 1,
    floor: { y: 0, radius: 1, strength: 0 },
    trail, trailSeconds: trailSeconds[0], contact,
    swing: 0, swingFade: 0, flash: 0, dust: 0,
  };
  let shownWidth = -1;

  function place(): Point & { r: number } {
    const small = Math.max(home.r * 0.47, Math.min(width, height) * 0.045);
    const above = { x: contact.x - width * 0.035, y: contact.y - height * 0.17 };
    if (hit.fly > 0) {
      const exit = { x: width + small * 8, y: contact.y + height * 0.13 };
      const t = hit.fly;
      return { x: mix(contact.x, exit.x, t), y: mix(contact.y, exit.y, t ** 1.4), r: small * (1 + 1.3 * t) };
    }
    if (hit.drop > 0) {
      return { x: mix(above.x, contact.x, hit.drop), y: mix(above.y, contact.y, hit.drop), r: small };
    }
    const t = approach ** 1.3;
    const at = curve(
      home,
      { x: home.x - width * 0.01, y: home.y - height * 0.62 },
      { x: above.x - width * 0.09, y: above.y - height * 0.42 },
      above,
      t,
    );
    return { ...at, r: mix(home.r, small, ease(t)) };
  }

  function draw(screenTop: number, time: number) {
    const stageTop = calm ? 0 : screenTop;
    const rewinding = strike.reversed();
    const ball = place();
    const away = hit.drop > 0 || approach > 0.002;

    const seconds = trailSeconds[quality.state.level] ?? trailSeconds[2];
    const last = trail[trail.length - 1];
    if (away && (!last || Math.hypot(ball.x - last.x, ball.y - last.y) > 0.5)) trail.push({ ...ball, time });
    while (trail.length && time - trail[0].time > seconds) trail.shift();

    const spin = Math.PI * (2.6 * approach + 0.5 * hit.drop + 5 * hit.fly);
    const settle = 1 - approach;
    ballTurn(turn, yaw * settle, pitch * settle, spin);

    const glow = 1 - 0.5 * press.amount;
    const lift = clamp((home.y - ball.y) / (height * 0.3));
    Object.assign(frame, {
      width, height, stageTop, time, ball, spin, glow, contact, trail,
      press: press.amount,
      trailSeconds: seconds,
      floor: {
        y: home.y + home.r * 1.16,
        radius: home.r * 1.75,
        strength: hit.drop > 0 ? 0 : 0.5 * glow * (1 - lift),
      },
      swing: rewinding ? 0 : hit.swing,
      swingFade: hit.fade,
      flash: rewinding ? 0 : hit.flash,
      dust: rewinding || quality.state.level > 0 ? 0 : hit.dust,
    } satisfies Partial<BallFrame>);
    renderer.draw(frame);

    // The page is lit from the same place as the ball.
    const flash = frame.flash;
    const lamp = { x: mix(ball.x, contact.x, flash), y: mix(ball.y, contact.y, flash) };
    // Light spreads as the ball climbs, so the name stays readable on tall screens.
    const climb = Math.abs(lamp.y - text.top) * 0.85 * approach * (1 - hit.fly);
    const reach = text.width * 0.69 * (mix(1, 0.6, approach) * glow + 0.75 * flash - 0.2 * hit.fly) + climb;
    name.style.setProperty("--lx", `${(lamp.x - text.left).toFixed(1)}px`);
    name.style.setProperty("--ly", `${(lamp.y - text.top).toFixed(1)}px`);
    name.style.setProperty("--reach", `${Math.max(reach, 1).toFixed(1)}px`);
    slot.style.setProperty("--gap", (0.6 * ease(clamp((approach - 0.08) / 0.3))).toFixed(3));

    const squeeze = rewinding ? 0 : clamp(hit.squeeze);
    const letters = Math.round(mix(letterWidth.rest, letterWidth.impact, squeeze) * 2) / 2;
    if (letters !== shownWidth) {
      shownWidth = letters;
      name.style.setProperty("--wdth", String(letters));
    }

    const shown = 1 - ease(clamp(approach / 0.3));
    copy.style.opacity = shown.toFixed(3);
    copy.style.pointerEvents = shown < 0.5 ? "none" : "";
    wash.style.transform = `translate(${contact.x}px, ${contact.y}px) scale(${hit.wash.toFixed(4)})`;
  }

  // ---- The loop runs only while something moves ----
  function tick(time: number, delta: number) {
    const dt = Math.min(delta / 1000, 0.05);
    const box = stage.getBoundingClientRect();

    if (box.bottom <= 0) {
      // The hero has left the screen: finish quietly instead of playing unseen.
      approach = target;
      struck = target >= 1;
      strike.pause().progress(struck ? 1 : 0);
      trail = [];
      draw(box.top, time);
      rest();
      return;
    }

    // While the strike has any progress, it owns the ball.
    if (strike.progress() === 0) {
      approach = chase(approach, target, drive.follow, dt);
      if (Math.abs(approach - target) < 0.0015) approach = target;
    }
    if (!struck && target >= 1 && approach > 0.985) {
      struck = true;
      approach = 1;
      strike.timeScale(1).play();
    } else if (struck && target < 1) {
      struck = false;
      strike.timeScale(drive.rewind).reverse();
    }

    yaw = chase(yaw, aim.yaw, pointer.follow, dt);
    pitch = chase(pitch, aim.pitch, pointer.follow, dt);

    draw(box.top, time);
    quality.sample(delta);
    stats?.show(renderer.kind, quality.state, time);

    const still =
      !strike.isActive() &&
      (strike.progress() > 0 || approach === target) &&
      trail.length === 0 &&
      !gsap.isTweening(press) &&
      Math.abs(yaw - aim.yaw) + Math.abs(pitch - aim.pitch) < 0.002;
    if (still) rest();
  }

  function wake() {
    if (awake || !alive) return;
    awake = true;
    quality.restart();
    gsap.ticker.add(tick);
  }

  function rest() {
    awake = false;
    gsap.ticker.remove(tick);
  }

  // ---- Inputs ----
  const scroll = ScrollTrigger.create({
    trigger: track,
    start: "top top",
    end: "bottom bottom",
    onUpdate: (self) => follow(self.progress),
    onRefresh: (self) => follow(self.progress),
  });

  function follow(progress: number) {
    target = calm ? 0 : clamp(progress / drive.approachScroll);
    wake();
  }

  function remeasure() {
    // Read the letters at their resting width, whatever is playing.
    name.style.setProperty("--wdth", String(letterWidth.rest));
    shownWidth = letterWidth.rest;
    measure();
    draw(stage.getBoundingClientRect().top, gsap.ticker.time);
    wake();
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      if (calm || !finePointer.matches || approach > 0.5) return;
      aim = {
        yaw: clamp((event.clientX - home.x) / width, -1, 1) * pointer.turn,
        pitch: clamp((event.clientY - home.y) / height, -1, 1) * pointer.turn,
      };
      wake();
    },
    listen,
  );
  window.addEventListener(
    "pointerdown",
    (event) => {
      const top = stage.getBoundingClientRect().top;
      if (calm || approach > 0.02) return;
      if (Math.hypot(event.clientX - home.x, event.clientY - top - home.y) > home.r) return;
      gsap.to(press, { amount: 1, duration: 0.12, ease: "power2.out", overwrite: true });
      wake();
    },
    listen,
  );
  const release = () => {
    if (press.amount === 0 && !gsap.isTweening(press)) return;
    gsap.to(press, { amount: 0, duration: 0.7, ease: "elastic.out(1, 0.4)", overwrite: true });
    wake();
  };
  window.addEventListener("pointerup", release, listen);
  window.addEventListener("pointercancel", release, listen);

  // Tabbing back into the faded introduction brings the top of the page back.
  copy.addEventListener(
    "focusin",
    (event) => {
      if (approach > 0.05 && (event.target as Element).matches(":focus-visible")) window.scrollTo(0, 0);
    },
    listen,
  );

  const resized = new ResizeObserver(remeasure);
  resized.observe(stage);
  document.fonts.ready.then(() => alive && remeasure());

  // ---- The 3D ball arrives after the page is usable ----
  function useFlatBall() {
    if (renderer.kind === "flat") return;
    renderer.destroy();
    renderer = createFlatBall(slot);
    renderer.resize(width, height, contact);
    stage.dataset.ball = "flat";
    wake();
  }

  async function loadBall() {
    try {
      const { createGlBall } = await import("@/ball/glBall");
      if (!alive) return;
      const made = createGlBall(calm ? stage : document.body, useFlatBall);
      renderer.destroy();
      renderer = made;
      renderer.resize(width, height, contact);
      renderer.warm();
      draw(stage.getBoundingClientRect().top, gsap.ticker.time);
      stage.dataset.ball = "gl";
    } catch {
      // No WebGL: the drawn ball already on the page carries on.
      stage.dataset.ball = "flat";
    }
  }
  const whenIdle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 200));
  if (params.get("ball") === "flat") stage.dataset.ball = "flat";
  else whenIdle(() => void loadBall());

  return () => {
    alive = false;
    listeners.abort();
    resized.disconnect();
    scroll.kill();
    strike.kill();
    gsap.killTweensOf(press);
    rest();
    renderer.destroy();
    stats?.remove();
    delete stage.dataset.ball;
  };
}
