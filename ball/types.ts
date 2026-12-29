export type Point = { x: number; y: number };
export type TrailPoint = Point & { r: number; time: number };

/** One picture of the scene. The shot's effects use pixels inside the hero stage. */
export type BallFrame = {
  width: number;
  height: number;
  /** Where the stage currently sits on screen. */
  stageTop: number;
  /** The same for the ball and its trail, which later travel down the page. */
  ballTop: number;
  /** Screen height below which the ball is white, because the page there is pink. */
  pinkFrom: number;
  time: number;
  ball: Point & { r: number };
  /** Row-major rotation from ball space to view space. */
  turn: Float32Array;
  /** The same roll as one angle, for the drawn ball. */
  spin: number;
  /** 0 to 1, how far the ball is pressed. */
  press: number;
  /** Light given off by the ball, 0 to 1. */
  glow: number;
  floor: { y: number; radius: number; strength: number };
  trail: readonly TrailPoint[];
  trailSeconds: number;
  contact: Point;
  /** Which arc of light the bat leaves. */
  arc: "drive" | "six";
  /** Light spreading on the ground, on the ball's own scale; progress from 0 to 1. */
  ripple: Point & { r: number; progress: number };
  rippleTop: number;
  /** Progress of the arc of light and of its fade. */
  swing: number;
  swingFade: number;
  flash: number;
  /** Progress of the dust, or 0 for none. */
  dust: number;
};

export interface BallRenderer {
  readonly kind: "gl" | "flat";
  /** `tallest` is the full screen height, which on phones exceeds the stage. */
  resize(width: number, height: number, contact: Point, tallest: number): void;
  /** Prepares the last shot's arc, struck at this point of its stage. */
  setSix(contact: Point | null): void;
  /** Draws the ball over the page's pictures instead of behind them. */
  setFront(front: boolean): void;
  draw(frame: BallFrame): void;
  /** Draws every effect once, unseen, so the first strike does not stutter. */
  warm(): void;
  setLevel(level: number): void;
  destroy(): void;
}
