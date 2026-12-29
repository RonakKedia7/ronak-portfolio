"use client";

import type { ComponentProps, PointerEvent } from "react";
import { SmartLink } from "./SmartLink";

type Props = ComponentProps<"a"> & { href: string; outline?: boolean };

/** Remembers which side the pointer crossed, so the fill can follow it. */
function markSide(event: PointerEvent<HTMLAnchorElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  const side = event.clientX < box.left + box.width / 2 ? "left" : "right";
  event.currentTarget.style.setProperty("--from", side);
}

export function ButtonLink({ outline = false, className = "", ...rest }: Props) {
  return (
    <SmartLink
      {...rest}
      className={`button ${outline ? "button-outline" : ""} ${className}`}
      onPointerEnter={markSide}
      onPointerLeave={markSide}
    />
  );
}
