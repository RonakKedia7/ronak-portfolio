import type { Point } from "@/motion/ball/types";
import { clamp, ease } from "@/motion/utils/math";
import { ring as timing } from "@/motion/utils/settings";

/**
 * The gold ring around RKS Jewellers. On large screens and upright phones the
 * picture is held in place (CSS sticky) while the ball goes round it once,
 * drawing the ring. The scroll moves the ball on large screens. A swipe starts
 * and stops too suddenly for that, so on phones the lap plays by itself.
 */
export type Ring = {
  /** The lap takes its own time instead of following the scroll. */
  paced: boolean;
  /** Scroll positions between which the picture is held. */
  start: number;
  end: number;
  /** Where the held area sits on screen for a scroll position. */
  top(scroll: number): number;
  /** The ball on the ring, inside the held area. `front` means over the picture. */
  place(scroll: number): Point & { r: number; front: boolean };
  /** Draws the ring up to the ball and brings the picture up to full size. */
  show(scroll: number): void;
};

const SAMPLES = 80;

/** Walking along a path is slow, and its shape never changes: done once for each. */
const walked = new WeakMap<SVGPathElement, DOMPoint[]>();
function walk(path: SVGPathElement) {
  let points = walked.get(path);
  if (!points) {
    const length = path.getTotalLength();
    points = Array.from({ length: SAMPLES + 1 }, (_, i) => DOMPoint.fromPoint(path.getPointAtLength((i / SAMPLES) * length)));
    walked.set(path, points);
  }
  return points;
}

export function createRing(ballRadius: number): Ring | null {
  const track = document.querySelector<HTMLElement>(".rks-track");
  const pin = track?.querySelector<HTMLElement>(".rks-pin");
  const stage = pin?.querySelector<HTMLElement>(".rks-stage");
  if (!track || !pin || !stage || getComputedStyle(pin).position !== "sticky") return null;
  if (track.offsetHeight <= pin.offsetHeight) return null;

  const held = pin.getBoundingClientRect();
  // The front half first, right to left, then the back half home again.
  const points = (["front", "back"] as const).flatMap((layer) => {
    // One ring for wide pictures and one for the phone; only one is shown.
    const shown = [...stage.querySelectorAll(`.gold-ring-${layer}`)].find((half) => half.getClientRects().length > 0);
    const path = shown?.querySelector("path");
    const matrix = path?.getScreenCTM();
    if (!path || !matrix) return [];
    const placed = walk(path).map((point) => {
      const at = point.matrixTransform(matrix);
      return { x: at.x, y: at.y - held.top };
    });
    return layer === "front" ? placed : placed.reverse();
  });
  if (points.length === 0) return null;

  const start = track.getBoundingClientRect().top + window.scrollY;
  const end = start + track.offsetHeight - pin.offsetHeight;
  const paced = window.matchMedia("(max-width: 767px)").matches;
  const progress = (scroll: number) => {
    const t = clamp((scroll - start) / (end - start));
    // By itself, the ball arrives at speed and slows down at the end of the lap.
    return paced ? 1 - (1 - t) ** 1.6 : ease(t);
  };
  let shown = -1;

  return {
    paced,
    start,
    end,
    top: (scroll) => (scroll < start ? start - scroll : Math.min(end - scroll, 0)),
    place(scroll) {
      const p = progress(scroll);
      const t = p * (points.length - 1);
      const i = Math.min(Math.floor(t), points.length - 2);
      const [a, b] = [points[i], points[i + 1]];
      return {
        x: a.x + (b.x - a.x) * (t - i),
        y: a.y + (b.y - a.y) * (t - i),
        // Larger as it passes in front, smaller behind.
        r: ballRadius * (1 + timing.depth * Math.sin(p * 2 * Math.PI)),
        front: p > 0 && p < 0.5,
      };
    },
    show(scroll) {
      const p = progress(scroll);
      if (p === shown) return;
      shown = p;
      stage.style.setProperty("--ring-front", clamp(p * 2).toFixed(4));
      stage.style.setProperty("--ring-back", clamp(p * 2 - 1).toFixed(4));
      stage.style.setProperty("--grow", ease(clamp(p / timing.grown)).toFixed(4));
    },
  };
}
