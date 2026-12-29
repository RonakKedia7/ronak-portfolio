import gsap from "gsap";
import type { Point } from "@/motion/ball/types";
import { mix } from "@/motion/utils/math";
import { drive, six, washSize } from "@/motion/utils/settings";

/**
 * The last shot. The ball reaches the contact section, an arc of light loops
 * overhead, the ball goes for six and pink floods the page. The ball then
 * drops back in and travels on to the name in the footer.
 */
export type Finish = {
  /** Scroll position at which the shot is played. */
  at: number;
  /** Where the ball is struck, inside the stage. */
  contact: Point;
  /** The same point on the page. */
  meet: Point;
  /** Where the ball leaves the top of the stage. */
  exit: Point;
  /** The ball's radius when it is struck. */
  radius: number;
  hit: { swing: number; fade: number; flash: number; fly: number; dust: number; wash: number };
  top(scroll: number): number;
  place(): Point & { r: number };
  state(): "before" | "playing" | "after";
  rewinding(): boolean;
  play(): void;
  rewind(): void;
  /** Jumps to the start or the end without playing. */
  settle(done: boolean): void;
  seen(scroll: number): boolean;
  stop(): void;
};

export function createFinish(ballRadius: number, onEnd: () => void): Finish | null {
  const track = document.querySelector<HTMLElement>(".six-track");
  const stage = track?.querySelector<HTMLElement>(".six-back");
  const wash = stage?.querySelector<HTMLElement>(".six-wash");
  if (!track || !stage || !wash) return null;
  const root = document.documentElement;
  // Shows the dark stage, which stays hidden without this script.
  root.dataset.flood ??= "off";

  const width = stage.clientWidth;
  const height = Math.min(stage.offsetHeight, window.innerHeight);
  const start = track.getBoundingClientRect().top + window.scrollY;
  const hold = track.offsetHeight - stage.offsetHeight;
  const contact = { x: width * (width < 768 ? 0.56 : 0.7), y: height * 0.76 };
  const exit = { x: contact.x + width * 0.07, y: -ballRadius * 9 };
  const hit = { swing: 0, fade: 0, flash: 0, fly: 0, dust: 0, wash: 0 };

  // Phones colour their toolbars to match the page.
  const bars = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const night = bars?.content ?? "";
  const pink = getComputedStyle(root).getPropertyValue("--color-ball").trim();
  const flood = (on: boolean) => {
    const now = on ? "on" : "off";
    if (root.dataset.flood === now) return;
    root.dataset.flood = now;
    if (bars) bars.content = on ? pink : night;
  };
  const paint = () => {
    wash.style.transform = `translate(${contact.x}px, ${contact.y}px) scale(${(hit.wash * washSize).toFixed(4)})`;
    flood(hit.wash > 0.28);
  };
  let state: ReturnType<Finish["state"]> = "before";
  const end = (now: typeof state) => () => {
    state = now;
    paint();
    onEnd();
  };
  const shot = gsap
    .timeline({ paused: true, onUpdate: paint, onComplete: end("after"), onReverseComplete: end("before") })
    .fromTo(hit, { swing: 0 }, { swing: 1, duration: six.swing, ease: "none" }, 0)
    .fromTo(hit, { fly: 0 }, { fly: 1, duration: six.flight, ease: "power1.out" }, six.contact)
    .fromTo(hit, { flash: 0 }, { flash: 1, duration: 0.04, ease: "none" }, six.contact)
    .to(hit, { flash: 0, duration: drive.flash, ease: "power1.out" }, six.contact + 0.04)
    .fromTo(hit, { dust: 0 }, { dust: 1, duration: drive.dust, ease: "none" }, six.contact)
    .fromTo(hit, { wash: 0 }, { wash: 1, duration: six.flood, ease: "power2.inOut" }, six.contact + 0.1)
    .fromTo(hit, { fade: 0 }, { fade: 1, duration: 0.5, ease: "none" }, six.swing * 0.8);
  paint();

  return {
    // Just before the section fills the screen, so a menu link plays it too.
    at: start - 4,
    contact,
    meet: { x: contact.x, y: start + contact.y },
    exit,
    radius: ballRadius,
    hit,
    top: (scroll) => (scroll < start ? start - scroll : Math.min(start + hold - scroll, 0)),
    place() {
      const t = hit.fly;
      return { x: mix(contact.x, exit.x, t), y: mix(contact.y, exit.y, t), r: ballRadius * (1 + 2.2 * t) };
    },
    state: () => state,
    rewinding: () => shot.reversed(),
    play() {
      state = "playing";
      shot.timeScale(1).play();
    },
    rewind() {
      state = "playing";
      shot.timeScale(drive.rewind).reverse();
    },
    settle(done) {
      state = done ? "after" : "before";
      shot.pause().progress(done ? 1 : 0, true);
      paint();
    },
    seen: (scroll) => scroll > start - height && scroll < start + track.offsetHeight - height * 0.4,
    stop() {
      shot.kill();
      if (bars) bars.content = night;
    },
  };
}
