/** Small RONAK with the ball as its O. At this size the stitches are left out. */
export function Logo() {
  return (
    <span aria-hidden="true" className="logo">
      R
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="50" fill="var(--logo-ball)" />
        <path d="M36 2Q74 40 64 98" fill="none" stroke="#0a0b10" strokeOpacity=".7" strokeWidth="7" />
      </svg>
      NAK
    </span>
  );
}
