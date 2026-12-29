import type { ReactNode, Ref } from "react";

type Props = {
  slotRef?: Ref<HTMLSpanElement>;
  /** What sits in the O. Left empty, the gap stays. */
  children?: ReactNode;
};

/** RONAK at full width with a round slot for the ball. Decorative: pair it with real text. */
export function NameWord({ slotRef, children }: Props) {
  return (
    <span aria-hidden="true" className="name-word">
      <span>R</span>
      <span ref={slotRef} className="ball-slot">
        {children}
      </span>
      <span>N</span>
      <span>A</span>
      <span>K</span>
    </span>
  );
}
