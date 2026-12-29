"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const LIMIT = 25;
/** The rate moves up and down once by itself, to show that it can be moved. */
const HINT = [[0, 16], [900, -14], [1900, 0]] as const;

const describe = (rate: number) =>
  rate === 0 ? "Today’s rate" : `${Math.abs(rate)}% ${rate > 0 ? "above" : "below"} today’s rate`;

/** The price of a piece as a sum. Moving the gold rate changes the metal, and the price with it. */
export function PriceMove() {
  const [rate, setRate] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const touched = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        for (const [wait, to] of HINT) timers.push(window.setTimeout(() => touched.current || setRate(to), 500 + wait));
      },
      { threshold: 0.4 },
    );
    observer.observe(frame.current!);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={frame} className="price" style={{ "--rate": rate } as CSSProperties}>
      <div className="price-sum">
        <p>net weight × today’s rate for that purity</p>
        <span aria-hidden="true" className="price-bar price-metal" />
        <p>+ stones</p>
        <span aria-hidden="true" className="price-bar price-stones" />
        <p>+ making charge</p>
        <span aria-hidden="true" className="price-bar price-making" />
        <p className="price-equals">= price</p>
        <span aria-hidden="true" className="price-bar price-total" />
      </div>
      <div className="rate">
        <div className="rate-text">
          <label htmlFor="gold-rate">Drag the ring to move the gold rate</label>
          <output htmlFor="gold-rate" className="label">
            {describe(rate)}
          </output>
        </div>
        <div className="rate-line">
          <input
            id="gold-rate"
            type="range"
            min={-LIMIT}
            max={LIMIT}
            value={rate}
            aria-valuetext={describe(rate)}
            onPointerDown={() => (touched.current = true)}
            onChange={(event) => {
              touched.current = true;
              setRate(Number(event.target.value));
            }}
          />
          <span aria-hidden="true" className="rate-ring" />
        </div>
        <p className="caption">The stones and the making charge stay the same. The bars are only an example, not real prices.</p>
      </div>
    </div>
  );
}
