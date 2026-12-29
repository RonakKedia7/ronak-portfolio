"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, type MouseEvent } from "react";
import { startTorch, type Torch } from "@/motion/scenes/torch";
import { FlatBall } from "./FlatBall";
import { NameWord } from "./NameWord";

/**
 * A dark ground with the name missing its ball. The pointer is a torch.
 * Finding the ball puts it back in the name and leads home. Without script or
 * with reduced motion the ground is lit and the ball is an ordinary link.
 */
export function LostBall() {
  const router = useRouter();
  const field = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLSpanElement>(null);
  const ball = useRef<HTMLAnchorElement>(null);
  const torch = useRef<Torch>(null);

  useEffect(() => {
    torch.current = startTorch({ field: field.current!, slot: slot.current!, ball: ball.current! });
    return () => torch.current?.stop();
  }, []);

  function putBack(event: MouseEvent) {
    if (!torch.current?.lit || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void torch.current.putBack().then(() => router.push("/"));
  }

  return (
    <div ref={field} className="lost-field">
      <div className="name-final lost-name">
        <NameWord slotRef={slot} />
      </div>
      <Link ref={ball} href="/" onClick={putBack} aria-label="Put the ball back and go to the start" className="lost-ball">
        <FlatBall halo />
      </Link>
    </div>
  );
}
