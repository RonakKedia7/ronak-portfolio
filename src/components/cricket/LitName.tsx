import type { ReactNode, Ref } from "react";
import { NameWord } from "./NameWord";

type Props = {
  className?: string;
  ref?: Ref<HTMLSpanElement>;
  slotRef?: Ref<HTMLSpanElement>;
  children?: ReactNode;
};

/**
 * RONAK in the dark, with the same letters in white on top, seen only through
 * a round light (motion/effects/nameLight.ts). Both are drawn once: only the light moves.
 */
export function LitName({ className = "", ref, slotRef, children }: Props) {
  return (
    <span ref={ref} aria-hidden="true" className={`lit-name ${className}`}>
      <NameWord slotRef={slotRef}>{children}</NameWord>
      <span className="name-light-frame">
        <span className="name-light">
          <span className="name-light-letters">
            <NameWord />
          </span>
        </span>
      </span>
    </span>
  );
}
