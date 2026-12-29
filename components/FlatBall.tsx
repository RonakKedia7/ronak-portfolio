const SEAM = "M52 -4Q74 50 52 104";

/** Drawn ball. Shown before the canvas starts, and in its place if it cannot. */
export function FlatBall() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="flat-ball">
      <defs>
        <radialGradient id="ball-body" cx="36%" cy="30%" r="78%">
          <stop offset="0" stopColor="#ff86ab" />
          <stop offset=".38" stopColor="#ff3e78" />
          <stop offset=".8" stopColor="#c4204f" />
          <stop offset="1" stopColor="#7e1233" />
        </radialGradient>
        <radialGradient id="ball-halo">
          <stop offset="0" stopColor="#ff3e78" stopOpacity=".5" />
          <stop offset=".45" stopColor="#ff3e78" stopOpacity=".16" />
          <stop offset="1" stopColor="#ff3e78" stopOpacity="0" />
        </radialGradient>
        <clipPath id="ball-edge">
          <circle cx="50" cy="50" r="50" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="150" fill="url(#ball-halo)" />
      <circle cx="50" cy="50" r="50" fill="url(#ball-body)" />
      <g clipPath="url(#ball-edge)">
        <g transform="rotate(-18 50 50)" fill="none" stroke="#1a0610">
          <path d={SEAM} strokeWidth="13" strokeDasharray="1.5 2.6" strokeOpacity=".82" />
          <path d={SEAM} strokeWidth="5.4" stroke="#ff3e78" />
          <path d={SEAM} strokeWidth="1.5" />
        </g>
      </g>
    </svg>
  );
}
