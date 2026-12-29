/** Every bounce of this visit on one pitch. motion/effects/pitch.ts adds the marks; without a travelling ball it is not shown. */
export function PitchMap() {
  return (
    <figure data-lit data-once className="pitch">
      <svg aria-hidden="true" viewBox="0 0 320 410" fill="none">
        <path className="pitch-ground" d="M32 392L98 34H222L288 392Z" />
        <path d="M20 372H300M62 392L72 338M258 392L248 338M46 392H274M84 52H236M112 34L108 60M208 34L212 60M99 42H221" />
        <path className="pitch-stumps" d="M150 392V362M160 392V362M170 392V362M155 42V26M160 42V26M165 42V26" />
        <g className="pitch-bounces" />
      </svg>
      <figcaption>
        <p className="pitch-title">
          Your pitch map <span className="label pitch-count" />
        </p>
        <p className="pitch-full">Every bounce from your visit. The faster the ball was moving, the shorter it pitched.</p>
        <p className="pitch-empty">Nothing has bounced yet. Scroll back up and the ball will leave its marks here.</p>
      </figcaption>
    </figure>
  );
}
