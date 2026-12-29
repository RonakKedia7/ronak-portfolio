import type { BallRenderer } from "./types";

/** Moves the drawn ball. Used when WebGL is missing or the device is too slow. */
export function createFlatBall(slot: HTMLElement): BallRenderer {
  const svg = slot.querySelector<SVGElement>(".flat-ball")!;
  // Where the ball sits in the name, measured inside the stage.
  let base = { x: 0, y: 0, size: 1 };
  return {
    kind: "flat",
    resize() {
      const box = slot.getBoundingClientRect();
      const stage = slot.closest(".hero-stage")!.getBoundingClientRect();
      base = {
        x: box.left - stage.left + box.width / 2,
        y: box.top - stage.top + box.height / 2,
        size: box.width,
      };
    },
    warm() {},
    setSix() {},
    setFront() {},
    setLevel() {},
    draw({ ball, spin, press }) {
      const x = ball.x - base.x;
      const y = ball.y - base.y;
      const size = (ball.r * 2) / base.size;
      svg.style.transform = `translate(${x}px, ${y}px) scale(${size * (1 + press * 0.06)}, ${size * (1 - press * 0.1)}) rotate(${spin}rad)`;
    },
    destroy() {
      svg.style.transform = "";
    },
  };
}
