import gsap from "gsap";
import { chase, clamp } from "@/motion/utils/math";

/** What the ring opens over. The case study's price slider counts too. */
const PRESSABLE = "a, button, label, [role=button], input[type=range], input[type=radio]";
/** Where the ordinary text cursor, or the 404 page's torch, takes over. */
const AWAY = "input:not([type=range], [type=radio]), textarea, .lost-field";

const size = { rest: 1, over: 1.15, pressed: 0.7 } as const;
/** Degrees the ring turns when it opens, the way a right-arm leg break turns. */
const SPIN = -150;
/** Seconds between looks at what is under a still mouse while the page moves. */
const LOOK = 0.12;

/**
 * The ring of stitches around the mouse pointer. The dot in its middle is the
 * browser's own cursor image (pointer.css), so it never lags; the ring
 * follows, opens a little over links and snaps in on a click. Runs only while moving.
 */
export function createPointer(ring: HTMLElement): () => void {
  const root = document.documentElement;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const listen = { signal: listeners.signal, passive: true };

  const hand = { x: 0, y: 0 };
  const at = { x: 0, y: 0, scale: 1, turn: 0 };
  let turned = 0;
  let over = false;
  let pressed = false;
  let shown = false;
  let awake = false;
  let looked = 0;
  /** The page is moving under the mouse, or a colour is still spreading, until this time. */
  let restless = 0;

  function show(on: boolean) {
    if (on === shown) return;
    shown = on;
    ring.dataset.shown = String(on);
  }

  function look(target: Element | null) {
    if (!target) return show(false);
    show(target.closest(AWAY) === null);
    const now = target.closest(PRESSABLE);
    if ((now !== null) !== over) {
      over = !over;
      if (over) turned += SPIN;
    }
    // --ink is the colour of writing on the surface below, so it shows up there.
    const dark = getComputedStyle(target).getPropertyValue("--ink").trim() === "#0a0b10";
    root.dataset.pointer = dark ? "dark" : "light";
    ring.dataset.over = !now ? "none" : now.matches(".button") ? "button" : "link";
  }

  function tick(time: number, delta: number) {
    const dt = Math.min(delta / 1000, 0.05);
    if (time < restless && time - looked > LOOK) {
      looked = time;
      look(document.elementFromPoint(hand.x, hand.y));
    }
    const goal = pressed ? size.pressed : over ? size.over : size.rest;
    const before = at.x;
    at.x = calm.matches ? hand.x : chase(at.x, hand.x, 20, dt);
    at.y = calm.matches ? hand.y : chase(at.y, hand.y, 20, dt);
    at.scale = calm.matches ? goal : chase(at.scale, goal, pressed ? 34 : 14, dt);
    if (!calm.matches) {
      // It also rolls a little with the hand.
      turned += clamp(at.x - before, -40, 40) * 1.1;
      at.turn = chase(at.turn, turned, 7, dt);
    }
    ring.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px) rotate(${at.turn.toFixed(1)}deg) scale(${at.scale.toFixed(3)})`;
    const left = Math.abs(at.x - hand.x) + Math.abs(at.y - hand.y) + Math.abs(at.scale - goal) * 40 + (calm.matches ? 0 : Math.abs(at.turn - turned));
    if (left < 0.3 && time > restless) {
      awake = false;
      gsap.ticker.remove(tick);
    }
  }

  function wake() {
    if (awake) return;
    awake = true;
    gsap.ticker.add(tick);
  }

  window.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse") return show(false);
      Object.assign(hand, { x: event.clientX, y: event.clientY });
      // Arriving from outside the window, it starts at the mouse.
      if (!shown) Object.assign(at, hand);
      look(event.target as Element);
      wake();
    },
    listen,
  );
  window.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType !== "mouse") return show(false);
      pressed = true;
      wake();
    },
    listen,
  );
  const release = () => {
    pressed = false;
    if (shown) wake();
  };
  window.addEventListener("pointerup", release, listen);
  window.addEventListener("pointercancel", release, listen);
  window.addEventListener("dragend", release, listen);
  window.addEventListener(
    "scroll",
    () => {
      if (!shown) return;
      restless = gsap.ticker.time + 1.2;
      wake();
    },
    listen,
  );
  root.addEventListener("pointerleave", () => show(false), listen);

  return () => {
    listeners.abort();
    gsap.ticker.remove(tick);
    delete root.dataset.pointer;
  };
}
