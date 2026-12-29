import { useId } from "react";

const SEAM = "M52 -4Q74 50 52 104";
const tones = {
  pink: { shades: ["#ff86ab", "#ff3e78", "#c4204f", "#7e1233"], thread: "#1a0610" },
  white: { shades: ["#ffffff", "#f3f4ee", "#cfd0cb", "#8f908c"], thread: "#0a0b10" },
} as const;

type Props = { tone?: keyof typeof tones; halo?: boolean; className?: string };

/** Drawn ball. In the hero it shows before the canvas starts, or in its place if it cannot. */
export function FlatBall({ tone = "pink", halo = false, className = "flat-ball" }: Props) {
  const id = useId();
  const { shades, thread } = tones[tone];
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className={className}>
      <defs>
        <radialGradient id={`${id}body`} cx="36%" cy="30%" r="78%">
          <stop offset="0" stopColor={shades[0]} />
          <stop offset=".38" stopColor={shades[1]} />
          <stop offset=".8" stopColor={shades[2]} />
          <stop offset="1" stopColor={shades[3]} />
        </radialGradient>
        <radialGradient id={`${id}halo`}>
          <stop offset="0" stopColor={shades[1]} stopOpacity=".5" />
          <stop offset=".45" stopColor={shades[1]} stopOpacity=".16" />
          <stop offset="1" stopColor={shades[1]} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}edge`}>
          <circle cx="50" cy="50" r="50" />
        </clipPath>
      </defs>
      {halo && <circle cx="50" cy="50" r="150" fill={`url(#${id}halo)`} />}
      <circle cx="50" cy="50" r="50" fill={`url(#${id}body)`} />
      <g clipPath={`url(#${id}edge)`}>
        <g transform="rotate(-18 50 50)" fill="none" stroke={thread}>
          <path d={SEAM} strokeWidth="13" strokeDasharray="1.5 2.6" strokeOpacity=".82" />
          <path d={SEAM} strokeWidth="5.4" stroke={shades[1]} />
          <path d={SEAM} strokeWidth="1.5" />
        </g>
      </g>
    </svg>
  );
}
