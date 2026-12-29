import { ViewTransition, type ReactNode } from "react";

/**
 * The same thing on two pages: it moves from one place to the other when a link
 * is followed. Without a name it only fades, which suits text that wraps
 * differently on each page.
 */
export function Morph({ name, children }: { name?: string; children: ReactNode }) {
  return (
    <ViewTransition name={name} share="morph" enter="appear" exit="appear" default="none">
      {children}
    </ViewTransition>
  );
}
