/** Every timing in the cover drive. Durations are in seconds. */
export const drive = {
  /** Share of the pinned scroll used by the ball leaving the name. */
  approachScroll: 0.62,
  /** How quickly the ball catches up with the scroll position. Higher is tighter. */
  follow: 13,
  /** The arc of light, end to end, and the moment its leading edge meets the ball. */
  swing: 0.35,
  contact: 0.16,
  flight: 0.62,
  flash: 0.7,
  dust: 0.9,
  arcFade: 0.6,
  /** Letters squeeze on impact, then spring back. */
  squeeze: 0.07,
  spring: 0.7,
  wash: 0.85,
  /** Rewinding, when the visitor scrolls back up. */
  rewind: 1.7,
} as const;

/** Letter width axis: at rest, and at the moment of impact. */
export const letterWidth = { rest: 125, impact: 98 } as const;

/** The ball after the shot, travelling down the page. */
export const travel = {
  /** How quickly it catches up with the scroll position. Higher is tighter. */
  follow: 7,
  /** The furthest it may fall behind, as a share of the screen height. */
  leash: 0.55,
  /** Landing in the footer: letters give, then spring back. */
  landing: 0.9,
} as const;

export const pointer = { turn: 0.75, follow: 6 } as const;

/** The gold ring: how much larger the ball is in front, and when the picture is full size. */
export const ring = {
  depth: 0.42,
  grown: 0.72,
  /** Phones: seconds for one lap, how early it may start (in screens), and the ball's least speed on its way there (screens a second). */
  lap: 1.5,
  lead: 0.22,
  hurry: 1,
} as const;

/** The last shot. The leading strand of the arc reaches the ball at `contact`. */
export const six = { swing: 0.75, contact: 0.23, flight: 0.7, flood: 0.85 } as const;

/** The colour that floods the stage after a shot is drawn this many times smaller (.hero-wash, .six-wash). */
export const washSize = 5;

/** Light spreading along the ground where the ball lands. */
export const ripple = { duration: 0.75, squash: 0.55 } as const;

/** Trail length in seconds for each quality level, best first. */
export const trailSeconds = [0.3, 0.3, 0.16] as const;
