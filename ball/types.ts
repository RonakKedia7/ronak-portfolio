export type Point = { x: number; y: number };
export type TrailPoint = Point & { r: number; time: number };

/** One picture of the scene. Positions are pixels inside the hero stage. */
export type BallFrame = {
  width: number;
  height: number;
  /** Where the stage currently sits on screen. */
  stageTop: number;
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
  /** Progress of the arc of light and of its fade. */
  swing: number;
  swingFade: number;
  flash: number;
  /** Progress of the dust, or 0 for none. */
  dust: number;
};

export interface BallRenderer {
  readonly kind: "gl" | "flat";
  resize(width: number, height: number, contact: Point): void;
  draw(frame: BallFrame): void;
  /** Draws every effect once, unseen, so the first strike does not stutter. */
  warm(): void;
  setLevel(level: number): void;
  destroy(): void;
}
