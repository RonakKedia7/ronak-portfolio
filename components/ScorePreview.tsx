import type { CSSProperties } from "react";

const keys = ["0", "1", "2", "3", "4", "6", "WD", "W"];

/** Angle in degrees, length, and whether the shot reached the boundary. */
const shots: [number, number, boolean][] = [
  [20, 88, true], [48, 60, false], [95, 82, true], [140, 50, false], [170, 92, true],
  [205, 70, false], [238, 48, false], [290, 90, true], [325, 58, false],
];

/** A drawing of ScoreHive's score, buttons and shot map. */
export function ScorePreview() {
  return (
    <div role="img" aria-label="Drawing of a cricket score of 48 for 2 after 6.3 overs, with run buttons and a map of nine shots" className="score">
      <div className="score-board">
        <p className="score-total">48/2</p>
        <p className="label">6.3 overs</p>
        <div className="score-keys">
          {keys.map((key) => (
            <span key={key} className={key === "4" ? "score-key-on" : ""}>
              {key}
            </span>
          ))}
        </div>
      </div>
      <svg viewBox="-100 -100 200 200" fill="none" data-lit data-once className="score-map">
        <circle r="98" stroke="#5a5d6b" strokeWidth="1.4" />
        <circle r="52" stroke="#3b3f4e" strokeWidth="1.4" strokeDasharray="4 4" />
        <rect x="-5" y="-16" width="10" height="32" fill="#3b4154" />
        {shots.map(([angle, length, boundary], index) => {
          const turn = (angle * Math.PI) / 180;
          return (
            <path
              key={angle}
              pathLength="1"
              style={{ "--i": index } as CSSProperties}
              d={`M0 -12L${(Math.cos(turn) * length).toFixed(1)} ${(Math.sin(turn) * length).toFixed(1)}`}
              stroke={boundary ? "#ff3e78" : "#9295a3"}
              strokeWidth={boundary ? 2.4 : 1.6}
            />
          );
        })}
      </svg>
    </div>
  );
}
