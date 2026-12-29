"use client";

import { type CSSProperties, type MouseEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import { sections, type SectionId, site } from "@/content/site";
import { SmartLink } from "./SmartLink";

/** Time for the ball to roll to the chosen section before the sheet leaves. */
const ROLL_MS = 220;
/** A drag this long, or this fast in pixels per millisecond, closes the sheet. */
const DRAG_FAR = 90;
const DRAG_FAST = 0.5;

type Props = { current: SectionId | null; home: boolean; to: (id: SectionId) => string };

/**
 * The phone's menu: a sheet from the bottom, in reach of a thumb. The ball
 * rolls down the over to the section in view. The sheet stays laid out while
 * closed (see .menu), so opening it only has to move it.
 */
export function PhoneMenu({ current, home, to }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const drag = useRef<{ y: number; time: number; moving: boolean } | null>(null);
  const [chosen, setChosen] = useState<number | null>(null);
  const reached = chosen ?? sections.findIndex(({ id }) => id === current);

  const open = () => {
    setChosen(null);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  // Turning the phone can bring in the full header, which has no menu.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 768px)");
    const leave = () => dialog.current?.close();
    wide.addEventListener("change", leave);
    return () => wide.removeEventListener("change", leave);
  }, []);

  function choose(index: number, event: MouseEvent) {
    setChosen(index);
    // From a keyboard, close first so that focus carries on from the section.
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!home || calm || event.detail === 0) close();
    else window.setTimeout(close, ROLL_MS);
  }

  function startDrag(event: PointerEvent<HTMLElement>) {
    const sheet = event.currentTarget;
    const scrolls = sheet.scrollHeight > sheet.clientHeight + 1;
    if (scrolls && !(event.target as Element).closest(".menu-top")) return;
    drag.current = { y: event.clientY, time: event.timeStamp, moving: false };
  }

  function moveDrag(event: PointerEvent<HTMLElement>) {
    const from = drag.current;
    if (!from) return;
    const moved = event.clientY - from.y;
    if (!from.moving) {
      if (Math.abs(moved) < 8) return;
      from.moving = true;
      // The sheet now gets the click too, so no link opens at the end of a drag.
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    const { style } = event.currentTarget;
    style.transition = "none";
    style.translate = `0 ${Math.max(moved, 0)}px`;
  }

  function endDrag(event: PointerEvent<HTMLElement>) {
    const from = drag.current;
    drag.current = null;
    if (!from?.moving) return;
    const { style } = event.currentTarget;
    style.removeProperty("transition");
    style.removeProperty("translate");
    const moved = event.clientY - from.y;
    const speed = moved / Math.max(event.timeStamp - from.time, 1);
    if (event.type === "pointerup" && (moved > DRAG_FAR || (moved > 24 && speed > DRAG_FAST))) close();
  }

  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-label="Open menu" className="icon-button" onClick={open}>
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path d="M2 8h20M2 16h20" />
        </svg>
      </button>

      <dialog ref={dialog} aria-label="Menu" className="menu">
        <div aria-hidden="true" className="menu-dim" onClick={close} />
        <div className="menu-sheet" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
          <div className="menu-top">
            <span aria-hidden="true" className="menu-grip" />
            <button type="button" aria-label="Close menu" className="icon-button" onClick={close}>
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>

          <nav aria-label="Menu" className="menu-over" style={{ "--reached": Math.max(reached, 0) } as CSSProperties}>
            <ol>
              {sections.map(({ id, title }, index) => (
                <li key={id} style={{ "--i": index } as CSSProperties} data-bowled={index <= reached}>
                  <SmartLink
                    href={to(id)}
                    draggable={false}
                    onClick={(event) => choose(index, event)}
                    aria-current={index === reached ? "location" : undefined}
                  >
                    {title}
                  </SmartLink>
                </li>
              ))}
            </ol>
            {reached >= 0 && (
              <svg aria-hidden="true" viewBox="0 0 100 100" className="menu-ball">
                <circle cx="50" cy="50" r="50" fill="var(--color-ball)" />
                <path d="M36 2Q74 40 64 98" fill="none" stroke="#0a0b10" strokeOpacity=".7" strokeWidth="6" />
              </svg>
            )}
          </nav>

          <div className="menu-foot">
            <a href={`mailto:${site.email}`} className="text-link font-semibold">
              {site.email}
            </a>
            <ul className="flex gap-6">
              {site.profiles.map(({ label, href }) => (
                <li key={label}>
                  <SmartLink href={href} className="text-link">
                    {label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
