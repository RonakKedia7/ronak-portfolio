import gsap from "gsap";
import { createFlatBall } from "@/motion/ball/flatBall";
import type { BallFrame, BallRenderer, Point, TrailPoint } from "@/motion/ball/types";
import { createFinish, type Finish } from "./finish";
import { createJourney, type Journey, type Landing } from "@/motion/effects/journey";
import { lightEverything } from "@/motion/effects/lighting";
import { lightsOn } from "./lightsOn";
import { chase, clamp, ease, mix } from "@/motion/utils/math";
import { createNameLight } from "@/motion/effects/nameLight";
import { createPitch, scatter, type Pitch } from "@/motion/effects/pitch";
import { createQuality } from "@/motion/utils/quality";
import { createRing, type Ring } from "./ring";
import { screenHeight } from "@/motion/utils/screen";
import { drive, letterWidth, pointer, ring as ringTiming, ripple, trailSeconds, travel, washSize } from "@/motion/utils/settings";
import { createStats } from "@/motion/utils/stats";
import { ballTurn } from "@/motion/ball/turn";
import { whenQuiet } from "@/motion/utils/whenQuiet";

/** The ball is drawn in the coordinates of the scene that holds it. */
type Space = "hero" | "page" | "ring" | "six";

type Elements = {
  track: HTMLElement;
  stage: HTMLElement;
  copy: HTMLElement;
  wash: HTMLElement;
  name: HTMLElement;
  word: HTMLElement;
  slot: HTMLElement;
};

function curve(a: Point, b: Point, c: Point, d: Point, t: number): Point {
  const u = 1 - t;
  const at = (k: "x" | "y") => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k];
  return { x: at("x"), y: at("y") };
}

/**
 * The ball's whole story. Scrolling lifts it out of the name; past a set point
 * the strike plays by itself. It then travels down the page with the scroll,
 * goes round the gold ring, is hit once more and lands in the O of the footer.
 * Scrolling back up does it all in reverse.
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
  const nameLight = createNameLight(name);
  const listeners = new AbortController();
  const listen = { signal: listeners.signal, passive: true };
  let alive = true;

  // ---- Measurements, in pixels inside the stage ----
  let width = 1;
  let height = 1;
  /** Scroll positions where the ball starts to leave the name, and where it is struck. */
  let leave = 0;
  let launch = 1;
  let home = { x: 0, y: 0, r: 1 };
  let text = { left: 0, top: 0, width: 1 };
  let contact: Point = { x: 0, y: 0 };

  // ---- Live values ----
  let target = 0;
  let approach = 0;
  let struck = false;
  let awake = false;
  /** Read once a frame, before anything is written: reading it later makes the browser restyle twice. */
  let scrolled = 0;
  let yaw = 0;
  let pitch = 0;
  let aim = { yaw: 0, pitch: 0 };
  let trail: TrailPoint[] = [];
  let tallest = 1;
  // After the strike: where the ball is along its route, in scroll pixels.
  let journey: Journey | null = null;
  let ring: Ring | null = null;
  let finish: Finish | null = null;
  let bounces: Pitch | null = null;
  /** The ring's lap where it plays by itself. */
  let lap: "before" | "playing" | "after" = "before";
  let travelled = 0;
  let goal = 0;
  let travelling = false;
  /** Set after the last shot, while the ball catches up from off screen. */
  let joining = false;
  let space: Space = "hero";
  let landed = false;
  // Other pages stay in the document, hidden, so everything is looked up inside this one.
  const page = track.closest("main")!;
  const footerName = page.querySelector<HTMLElement>(".name-final");
  const footerSlot = footerName?.querySelector<HTMLElement>(".ball-slot");
  const press = { amount: 0 };
  const spread = { x: 0, y: 0, r: 1, progress: 0 };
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
    // The introduction fills the screen with a phone's toolbars showing; the stage is a little taller.
    height = copy.offsetHeight;
    leave = track.offsetTop;
    launch = leave + (track.offsetHeight - stage.offsetHeight) * drive.approachScroll;
    home = { x: gap.left - frame.left + gap.width / 2, y: gap.top - frame.top + gap.height / 2, r: gap.width / 2 };
    text = { left: letters.left - frame.left, top: letters.top - frame.top, width: letters.width };
    nameLight.measure();
    contact = { x: width * 0.54, y: height * 0.725 };
    trail = [];
    tallest = calm ? height : screenHeight("lvh");
    renderer.resize(width, height, contact, tallest);
    planJourney();
  }

  /** The travelling ball needs the full-page canvas, so the drawn ball stays home. */
  function planJourney() {
    const small = smallRadius();
    finish?.stop();
    ring = finish = journey = null;
    if (!calm && renderer.kind === "gl") {
      // Both can move things on the page, so they come before anything is measured.
      page.dataset.pitch = "";
      scatter(page);
      const radius = clamp(width * 0.019, 18, 34);
      ring = createRing(radius);
      finish = createFinish(radius, () => {
        joining = true;
        wake();
      });
      journey = createJourney(
        { scroll: launch, x: width + small * 8, y: launch + contact.y + height * 0.13, r: small },
        { height, tallest },
        { ring, finish },
        page,
      );
    }
    renderer.setSix(finish && journey ? finish.contact : null);
    if (journey) {
      bounces = createPitch(page, journey.landings);
      if (footerSlot) footerSlot.dataset.waiting = "";
      finish?.settle(window.scrollY >= finish.at);
      if (!travelling) {
        ring?.show(0);
        journey.lighting.update(-Infinity, 0, -1e6);
      }
    } else {
      clearScenes();
      bounces = null;
      delete page.dataset.pitch;
      travelling = false;
      if (footerSlot) delete footerSlot.dataset.waiting;
      footerSlot?.style.removeProperty("--gap");
      lightEverything(page);
    }
  }

  function clearScenes() {
    for (const name of ["--ring-front", "--ring-back", "--grow"]) {
      document.querySelector<HTMLElement>(".rks-stage")?.style.removeProperty(name);
    }
    delete document.documentElement.dataset.flood;
  }

  const smallRadius = () => Math.max(home.r * 0.47, Math.min(width, height) * 0.045);

  // ---- One picture ----
  const turn = new Float32Array(9);
  const frame: BallFrame = {
    width: 1, height: 1, stageTop: 0, ballTop: 0, pinkFrom: 1e6, time: 0,
    ball: { x: 0, y: 0, r: 1 }, turn, spin: 0, press: 0, glow: 1,
    floor: { y: 0, radius: 1, strength: 0 },
    trail, trailSeconds: trailSeconds[0], contact, arc: "drive", ripple: spread, rippleTop: 0,
    swing: 0, swingFade: 0, flash: 0, dust: 0,
  };
  let shownWidth = -1;

  /** The ball during the opening shot, in stage pixels. */
  function place(): Point & { r: number } {
    const small = smallRadius();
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

  /** Where a scene's own coordinates start on screen. */
  function topOf(which: Space, heroTop: number): number {
    if (which === "ring" && ring) return ring.top(scrolled);
    if (which === "six" && finish) return finish.top(scrolled);
    return which === "page" ? -scrolled : heroTop;
  }

  /** The travelling ball, in the coordinates of the scene it is in. */
  function placeTravelling(route: Journey): Point & { r: number; in: Space; front?: boolean } {
    if (finish?.state() === "playing") {
      // Ease the ball from its place on the page onto its mark in the held stage.
      const slip = finish.at + 4 - scrolled - finish.top(scrolled);
      const on = finish.place();
      return { ...on, y: on.y + slip * (1 - clamp(finish.hit.swing / 0.3)), in: "six" };
    }
    if (ring?.paced) {
      if (travelled >= ring.start && travelled <= ring.end) return { ...ring.place(travelled), in: "ring" };
      // The picture may already be held, or have moved on: ease between it and the page.
      const gate = travelled < ring.start ? ring.start : ring.end;
      const near = ease(1 - clamp(Math.abs(travelled - gate) / (height * 0.5)));
      const at = route.place(travelled);
      return { ...at, y: at.y + (ring.top(scrolled) - (gate - scrolled)) * near, in: "page" };
    }
    if (ring && travelled > ring.start && travelled < ring.end) {
      // The same at both ends of the ring, where the ball may lag behind the scroll.
      const slip = travelled - scrolled - ring.top(scrolled);
      const through = (travelled - ring.start) / (ring.end - ring.start);
      const on = ring.place(travelled);
      return { ...on, y: on.y + slip * (1 - ease(clamp(Math.min(through, 1 - through) / 0.12))), in: "ring" };
    }
    return { ...route.place(travelled), in: "page" };
  }

  function draw(screenTop: number, time: number) {
    const stageTop = calm ? 0 : screenTop;
    const shot = place();
    const riding = journey && travelling ? placeTravelling(journey) : null;
    const ball = riding ?? shot;
    const away = hit.drop > 0 || approach > 0.002;

    const now: Space = riding?.in ?? "hero";
    const ballTop = topOf(now, stageTop);
    if (now !== space) {
      const shift = topOf(space, stageTop) - ballTop;
      for (const point of trail) point.y += shift;
      space = now;
    }
    renderer.setFront(riding?.front ?? false);
    if (journey && riding) journey.lighting.update(travelled, ball.x, ball.y + ballTop + scrolled);

    // Only one of the two shots can be on screen.
    const shown6 = travelling && finish?.state() === "playing" ? finish : null;
    const act = shown6 ? shown6.hit : hit;
    const rewinding = shown6 ? shown6.rewinding() : strike.reversed();

    const seconds = trailSeconds[quality.state.level] ?? trailSeconds[2];
    const last = trail[trail.length - 1];
    if (away && (!last || Math.hypot(ball.x - last.x, ball.y - last.y) > 0.5)) trail.push({ x: ball.x, y: ball.y, r: ball.r, time });
    while (trail.length && time - trail[0].time > seconds) trail.shift();

    const spin =
      journey && travelling ? journey.roll(travelled) : Math.PI * (2.6 * approach + 0.5 * hit.drop + 5 * hit.fly);
    const settle = 1 - approach;
    ballTurn(turn, yaw * settle, pitch * settle, spin);

    const glow = riding ? 1 : 1 - 0.5 * press.amount;
    const lift = clamp((home.y - shot.y) / (height * 0.3));
    Object.assign(frame, {
      width, height, time, ball, spin, glow, trail, ballTop,
      stageTop: shown6 ? topOf("six", stageTop) : stageTop,
      contact: shown6 ? shown6.contact : contact,
      arc: shown6 ? "six" : "drive",
      ripple: spread,
      rippleTop: -scrolled,
      pinkFrom: riding && finish?.state() === "after" ? finish.at + 4 - scrolled : 1e6,
      press: press.amount,
      trailSeconds: seconds,
      floor: {
        y: home.y + home.r * 1.16,
        radius: home.r * 1.75,
        strength: hit.drop > 0 ? 0 : 0.5 * glow * (1 - lift),
      },
      swing: rewinding ? 0 : act.swing,
      swingFade: act.fade,
      flash: rewinding ? 0 : act.flash,
      dust: rewinding || quality.state.level > 0 ? 0 : act.dust,
    } satisfies Partial<BallFrame>);
    renderer.draw(frame);

    // The page is lit from the same place as the ball.
    const flash = shown6 ? 0 : frame.flash;
    const lamp = { x: mix(shot.x, contact.x, flash), y: mix(shot.y, contact.y, flash) };
    // Light spreads as the ball climbs, so the name stays readable on tall screens.
    const climb = Math.abs(lamp.y - text.top) * 0.85 * approach * (1 - hit.fly);
    const reach = text.width * 0.69 * (mix(1, 0.6, approach) * glow + 0.75 * flash - 0.2 * hit.fly) + climb;
    nameLight.move(lamp.x - text.left, lamp.y - text.top, reach);
    slot.style.setProperty("--gap", (0.6 * ease(clamp((approach - 0.08) / 0.3))).toFixed(3));

    const squeeze = strike.reversed() ? 0 : clamp(hit.squeeze);
    const letters = Math.round(mix(letterWidth.rest, letterWidth.impact, squeeze) * 2) / 2;
    if (letters !== shownWidth) {
      shownWidth = letters;
      name.style.setProperty("--wdth", String(letters));
    }

    const shown = 1 - ease(clamp(approach / 0.3));
    copy.style.opacity = shown.toFixed(3);
    copy.style.pointerEvents = shown < 0.5 ? "none" : "";
    wash.style.transform = `translate(${contact.x}px, ${contact.y}px) scale(${(hit.wash * washSize).toFixed(4)})`;
  }

  function drawNow() {
    scrolled = window.scrollY;
    draw(stage.getBoundingClientRect().top, gsap.ticker.time);
  }

  // ---- The loop runs only while something moves ----
  function tick(time: number, delta: number) {
    const dt = Math.min(delta / 1000, 0.05);
    const box = stage.getBoundingClientRect();
    scrolled = window.scrollY;

    // The hero has left the screen: finish the shot instead of playing it unseen.
    if (box.bottom <= 0 && (target >= 1 ? strike.progress() < 1 : approach !== target || strike.progress() > 0)) {
      approach = target;
      struck = target >= 1;
      strike.pause().progress(struck ? 1 : 0);
      trail = [];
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

    follow(dt);

    yaw = chase(yaw, aim.yaw, pointer.follow, dt);
    pitch = chase(pitch, aim.pitch, pointer.follow, dt);

    draw(box.top, time);
    quality.sample(delta);
    stats?.show(renderer.kind, quality.state, time);

    const still =
      !strike.isActive() &&
      (strike.progress() > 0 || approach === target) &&
      (!travelling || (travelled === goal && finish?.state() !== "playing")) &&
      !gsap.isTweening(spread) &&
      trail.length === 0 &&
      !gsap.isTweening(press) &&
      Math.abs(yaw - aim.yaw) + Math.abs(pitch - aim.pitch) < 0.002;
    if (still) rest();
  }

  /** Moves the ball along its route once the shot has carried it off screen. */
  function follow(dt: number) {
    const now = journey !== null && struck && hit.fly >= 1;
    if (now !== travelling) {
      travelling = now;
      travelled = goal = journey?.start ?? 0;
      joining = false;
      trail = [];
      if (!now) journey?.lighting.update(-Infinity, 0, -1e6);
    }
    if (!journey) return;
    // Back in the opening shot, perhaps by a jump: the last one has not happened yet.
    if (!travelling && finish && finish.state() !== "before") finish.settle(false);
    if (travelling) {
      const scroll = window.scrollY;
      const from = travelled;
      goal = scroll;
      if (finish) {
        const wanted = scroll >= finish.at;
        // Never play a shot nobody can see.
        if (!finish.seen(scroll) && finish.state() !== (wanted ? "after" : "before")) finish.settle(wanted);
        const state = finish.state();
        if (state === "playing") goal = travelled;
        else goal = state === "after" ? Math.max(scroll, finish.at + 1) : Math.min(scroll, finish.at);
      }
      if (!ring?.paced || !runLap(ring, scroll, dt)) {
        const leash = height * travel.leash;
        if (Math.abs(goal - travelled) < leash) joining = false;
        if (!joining) travelled = clamp(travelled, goal - leash, goal + leash);
        travelled = chase(travelled, goal, travel.follow, dt);
        if (Math.abs(travelled - goal) < 0.4) travelled = goal;
      }

      if (finish) {
        if (finish.state() === "before" && scroll >= finish.at && travelled >= finish.at - 24) finish.play();
        else if (finish.state() === "after" && scroll < finish.at && travelled <= finish.at + 2) {
          travelled = finish.at;
          finish.rewind();
        }
      }
      if (Math.abs(travelled - from) < height * 0.3) {
        const speed = Math.abs(travelled - from) / (height * Math.max(dt, 0.001));
        for (const landing of journey.landings) {
          if (landing.at <= Math.min(from, travelled) || landing.at > Math.max(from, travelled)) continue;
          bounce(landing);
          bounces?.add(landing, speed);
        }
      }
    }
    if (!travelling) lap = "before";
    ring?.show(!travelling ? 0 : !ring.paced || lap === "playing" ? travelled : lap === "after" ? ring.end : ring.start);

    const gap = travelling ? clamp((journey.end - travelled) / 90) : 1;
    footerSlot?.style.setProperty("--gap", (0.6 * gap).toFixed(3));
    const home = travelling && travelled >= journey.end - 1;
    if (home !== landed) {
      landed = home;
      if (landed) land();
    }
  }

  /**
   * Phones: as the picture arrives, the ball hurries to the ring, goes round at
   * its own pace, then waits until the page moves on. The ring starts and ends at the same point,
   * so on the way back up the ball simply leaves from there. True while it goes round.
   */
  function runLap(held: Ring, scroll: number, dt: number): boolean {
    if (scroll < held.start - height || scroll > held.end + height) {
      // Out of sight: finish it, or make it ready to play again.
      const done = scroll >= held.start;
      if (lap === "playing" && done) {
        travelled = held.end;
        joining = true;
      }
      lap = done ? "after" : "before";
      return false;
    }
    if (lap === "before") {
      if (scroll < held.start - height * ringTiming.lead) return false;
      if (travelled < held.start - 2) {
        goal = held.start;
        travelled = Math.min(goal, travelled + height * ringTiming.hurry * dt);
        return false;
      }
      lap = "playing";
      travelled = held.start;
    }
    if (lap === "playing") {
      travelled += ((held.end - held.start) * dt) / ringTiming.lap;
      goal = Math.max(goal, held.end);
      if (travelled < held.end) return true;
      travelled = held.end;
      lap = "after";
      joining = true;
      return true;
    }
    // Played. The ball belongs above the ring or below it, never in between.
    if (scroll < held.start) {
      if (travelled > held.start) {
        goal = held.end;
        if (travelled <= held.end + 2) travelled = goal = held.start;
      }
    } else if (travelled < held.end) {
      goal = held.start;
      if (travelled >= held.start - 2) travelled = goal = held.end;
    } else {
      goal = Math.max(goal, held.end);
    }
    return false;
  }

  /** Light spreads along the ground and the ball gives a little. */
  function bounce({ x, y, r }: Landing) {
    Object.assign(spread, { x, y: y + r, r });
    gsap.fromTo(spread, { progress: 0 }, { progress: 1, duration: ripple.duration, ease: "none", overwrite: true });
    gsap.fromTo(press, { amount: ripple.squash }, { amount: 0, duration: 0.6, ease: "elastic.out(1, 0.45)", overwrite: true });
  }

  function land() {
    gsap.fromTo(press, { amount: 0.8 }, { amount: 0, duration: travel.landing, ease: "elastic.out(1, 0.4)", overwrite: true });
    if (!footerName) return;
    gsap.fromTo(
      footerName,
      { "--wdth": 108 },
      { "--wdth": letterWidth.rest, duration: travel.landing, ease: "elastic.out(1, 0.45)", overwrite: true },
    );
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
  let lastScroll = window.scrollY;
  function aimForScroll() {
    const before = target;
    const jumped = lastScroll - window.scrollY;
    lastScroll = window.scrollY;
    target = calm ? 0 : clamp((window.scrollY - leave) / Math.max(launch - leave, 1));
    // Back at the top in one leap: the shot is not replayed backwards.
    if (target < 1 && struck && jumped > height * 1.5) settleHome();
    // Below the hero, only the travelling ball follows the scroll.
    if (target !== before || (journey && target >= 1)) wake();
  }
  window.addEventListener("scroll", aimForScroll, listen);

  /** The opening as it first was, with the ball in the name. */
  function settleHome() {
    struck = false;
    approach = target;
    strike.pause().progress(0);
    trail = [];
    gsap.killTweensOf(spread);
    spread.progress = 0;
    follow(0);
    drawNow();
  }

  // From far down, "Back to top" and the logo fade straight to the opening.
  document.addEventListener(
    "click",
    (event) => {
      const link = (event.target as Element).closest('a[href="#home"]');
      if (!link || link.closest("dialog") || calm || !document.startViewTransition || event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || window.scrollY < height * 2) return;
      event.preventDefault();
      const root = document.documentElement;
      root.dataset.rising = "";
      const fade = document.startViewTransition(() => {
        if (window.location.hash !== "#home") window.location.hash = "home";
        window.scrollTo(0, 0);
        aimForScroll();
      });
      fade.finished.finally(() => delete root.dataset.rising);
    },
    { signal: listeners.signal },
  );

  function remeasure() {
    // A page kept in the background has no size.
    if (stage.clientWidth === 0) return;
    // Read the letters at their resting width, whatever is playing.
    name.style.setProperty("--wdth", String(letterWidth.rest));
    shownWidth = letterWidth.rest;
    measure();
    aimForScroll();
    drawNow();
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

  // Pictures round their height differently once loaded; less than two pixels is no reason to stop and measure.
  let measured = [0, 0, 0];
  const resized = new ResizeObserver(() => {
    const now = [stage.clientWidth, stage.clientHeight, document.body.offsetHeight];
    if (now.every((size, i) => Math.abs(size - measured[i]) < 2)) return;
    measured = now;
    remeasure();
  });
  resized.observe(stage);
  // The route depends on the length of the page.
  resized.observe(document.body);
  document.fonts.ready.then(() => alive && remeasure());

  // ---- The 3D ball arrives after the page is usable ----
  function useFlatBall() {
    if (renderer.kind === "flat") return;
    renderer.destroy();
    renderer = createFlatBall(slot);
    renderer.resize(width, height, contact, tallest);
    stage.dataset.ball = "flat";
    planJourney();
    wake();
  }

  async function loadBall() {
    try {
      const [{ createGlBall }] = await Promise.all([import("@/motion/ball/glBall"), lightsOn()]);
      if (!alive) return;
      const made = createGlBall(calm ? stage : document.body, useFlatBall);
      renderer.destroy();
      renderer = made;
      renderer.resize(width, height, contact, tallest);
      planJourney();
      renderer.warm();
      drawNow();
      stage.dataset.ball = "gl";
    } catch {
      // No WebGL: the drawn ball already on the page carries on.
      stage.dataset.ball = "flat";
    }
  }
  if (params.get("ball") === "flat") stage.dataset.ball = "flat";
  else whenQuiet(() => alive && void loadBall(), listeners.signal);

  return () => {
    alive = false;
    listeners.abort();
    resized.disconnect();
    strike.kill();
    gsap.killTweensOf([press, spread]);
    finish?.stop();
    clearScenes();
    delete page.dataset.pitch;
    rest();
    renderer.destroy();
    stats?.remove();
    delete stage.dataset.ball;
    if (footerName) gsap.killTweensOf(footerName);
    if (footerSlot) delete footerSlot.dataset.waiting;
  };
}
