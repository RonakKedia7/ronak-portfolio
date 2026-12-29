type Props = { layer: "back" | "front"; view: string; cx: number; cy: number; rx: number; ry: number; tilt: number; width: number; className?: string };

/** Half of a ring. The back half goes under the picture, the front half over it. */
export function GoldRing({ layer, view, cx, cy, rx, ry, tilt, width, className = "" }: Props) {
  const front = layer === "front";
  const id = `gold-${layer}-${rx}`;
  // Both halves start at the right, where the ball meets the ring.
  const arc = `M${rx} 0A${rx} ${ry} 0 0 ${front ? 1 : 0} ${-rx} 0`;
  return (
    <svg aria-hidden="true" viewBox={view} className={`gold-ring gold-ring-${layer} ${className}`}>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#8a6220" />
          <stop offset=".3" stopColor="#ffe2a0" />
          <stop offset=".55" stopColor="#d9a441" />
          <stop offset={front ? ".82" : "1"} stopColor="#d9a441" />
          {front && <stop offset="1" stopColor="#ff3e78" />}
        </linearGradient>
      </defs>
      <g transform={`translate(${cx} ${cy}) rotate(${tilt})`} fill="none" stroke={`url(#${id})`}>
        <path d={arc} pathLength="1" strokeWidth={width * 3.6} strokeOpacity=".14" />
        <path d={arc} pathLength="1" strokeWidth={width} />
      </g>
    </svg>
  );
}
