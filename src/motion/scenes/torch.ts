import gsap from "gsap";
import { chase, clamp, ease, mix } from "@/motion/utils/math";

type Elements = { field: HTMLElement; slot: HTMLElement; ball: HTMLElement };

export type Torch = {
  /** False with reduced motion, when the ground is simply lit. */
  lit: boolean;
  putBack(): Promise<void>;
  stop(): void;
};

/** Places the ball can hide on wide screens, as shares of the field, clear of the text. */
const WIDE = [[0.86, 0.3], [0.66, 0.5], [0.9, 0.52]] as const;
/** On phones: across the screen, and up from the name towards the text. */
const PHONE = [[0.8, 0.5], [0.24, 0], [0.58, 1]] as const;

/** The torch follows the pointer, and wanders by itself until there is one. */
export function startTorch({ field, slot, ball }: Elements): Torch {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return { lit: false, putBack: () => Promise.resolve(), stop() {} };
  }
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  const spot = Math.floor(Math.random() * WIDE.length);

  const word = field.querySelector<HTMLElement>(".name-word")!;
  let width = 1;
  let height = 1;
  let name = { x: 0, y: 0 };
  let home = { x: 0, y: 0 };
  let beam = 1;
  const at = { x: 0, y: 0 };
  const hand = { x: 0, y: 0, until: 0 };
  const found = { amount: 0 };

  /** Run again when the phone is turned, because the layout changes with it. */
  function hide(box: DOMRect, letters: DOMRect) {
    let [left, top]: readonly [number, number] = WIDE[spot];
    if (box.width < 768) {
      const text = field.parentElement!.querySelector(".button")!.getBoundingClientRect();
      const room = ball.offsetHeight / 2 + 16;
      const low = letters.top - box.top - room;
      const high = Math.min(text.bottom - box.top + room, low);
      left = PHONE[spot][0];
      top = mix(low, high, PHONE[spot][1]) / box.height;
    }
    ball.style.left = `${left * 100}%`;
    ball.style.top = `${top * 100}%`;
  }

  function measure() {
    const box = field.getBoundingClientRect();
    const letters = word.getBoundingClientRect();
    hide(box, letters);
    width = box.width;
    height = box.height;
    name = { x: letters.left - box.left, y: letters.top - box.top };
    home = { x: ball.offsetLeft + ball.offsetWidth / 2, y: ball.offsetTop + ball.offsetHeight / 2 };
    beam = clamp(Math.min(width, height) * 0.36, 130, 320);
  }

  function point(x: number, y: number, seconds: number) {
    const box = field.getBoundingClientRect();
    Object.assign(hand, { x: x - box.left, y: y - box.top, until: performance.now() + seconds * 1000 });
  }

  function tick(time: number, delta: number) {
    const dt = Math.min(delta / 1000, 0.05);
    const held = performance.now() < hand.until;
    const goal = held
      ? hand
      : { x: width * (0.52 + 0.4 * Math.sin(time * 0.45 + 2.4)), y: height * (0.52 + 0.34 * Math.sin(time * 0.71)) };
    at.x = chase(at.x, goal.x, held ? 11 : 2, dt);
    at.y = chase(at.y, goal.y, held ? 11 : 2, dt);
    const seen = ease(clamp(1.25 - Math.hypot(at.x - home.x, at.y - home.y) / beam));
    field.style.setProperty("--tx", `${at.x.toFixed(1)}px`);
    field.style.setProperty("--ty", `${at.y.toFixed(1)}px`);
    field.style.setProperty("--beam", `${(beam + found.amount * width).toFixed(0)}px`);
    word.style.setProperty("--lx", `${(at.x - name.x).toFixed(1)}px`);
    word.style.setProperty("--ly", `${(at.y - name.y).toFixed(1)}px`);
    ball.style.setProperty("--seen", Math.max(seen, clamp(found.amount * 4)).toFixed(3));
  }

  measure();
  Object.assign(at, { x: width * 0.5, y: height * 0.5 });
  const resized = new ResizeObserver(measure);
  resized.observe(field);
  document.fonts.ready.then(measure);
  window.addEventListener("pointermove", (e) => e.pointerType !== "touch" && point(e.clientX, e.clientY, 1e6), options);
  const touch = (e: TouchEvent) => point(e.touches[0].clientX, e.touches[0].clientY, 2.5);
  window.addEventListener("touchstart", touch, options);
  window.addEventListener("touchmove", touch, options);
  document.documentElement.addEventListener("pointerleave", () => (hand.until = 0), options);
  gsap.ticker.add(tick);

  return {
    lit: true,
    async putBack() {
      const gap = slot.getBoundingClientRect();
      const now = ball.getBoundingClientRect();
      const scale = gap.width / now.width;
      const x = gap.left + gap.width / 2 - now.left - now.width / 2;
      const y = gap.top + gap.height / 2 - now.top - now.height / 2;
      await gsap
        .timeline()
        .to(found, { amount: 1, duration: 0.9, ease: "power2.inOut" }, 0)
        .to(ball, { x, duration: 0.7, ease: "power1.inOut" }, 0)
        .to(ball, { y, duration: 0.7, ease: "back.in(1.4)" }, 0)
        .to(ball, { scale, rotation: 360, duration: 0.7, ease: "power1.inOut" }, 0);
    },
    stop() {
      listeners.abort();
      resized.disconnect();
      gsap.ticker.remove(tick);
      gsap.killTweensOf([ball, found]);
      gsap.set(ball, { clearProps: "transform" });
    },
  };
}
