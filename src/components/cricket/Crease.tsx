import { BallStop } from "./BallStop";

/** Seen low from one end: the stumps' line behind, the batter's line in front, and one line down each side. */
const lines = "M0 76H1000M270 24H730M286 6L196 100M714 6L804 100";
const stumps = "M487 24V2M500 24V2M513 24V2";

type Props = {
  /** How far down the screen the ball lands, from 0 to 1. */
  at?: number;
  hop?: number;
  /** Sits at the end of its section instead of the start. */
  end?: boolean;
};

/**
 * The line between two sections. The ball lands on it, light runs out along it
 * from there, and both the light and the mark stay.
 */
export function Crease({ at = 0.62, hop, end }: Props) {
  return (
    <div aria-hidden="true" data-lit data-once data-vary="24 76 22 82" className={`crease ${end ? "crease-end" : ""}`}>
      {["crease-lines", "crease-lines crease-light"].map((layer) => (
        <svg key={layer} viewBox="0 0 1000 100" preserveAspectRatio="none" fill="none" className={layer}>
          <path d={lines} vectorEffect="non-scaling-stroke" />
          <path d={stumps} vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
      <BallStop at={at} hop={hop} land className="crease-ball" />
    </div>
  );
}
