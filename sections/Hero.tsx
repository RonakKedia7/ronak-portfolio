"use client";

import { useEffect, useRef } from "react";
import { FlatBall } from "@/components/FlatBall";
import { createCoverDrive } from "@/motion/coverDrive";

export function Hero() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLDivElement>(null);
  const wash = useRef<HTMLDivElement>(null);
  const name = useRef<HTMLHeadingElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const slot = useRef<HTMLSpanElement>(null);

  useEffect(
    () =>
      createCoverDrive({
        track: track.current!,
        stage: stage.current!,
        copy: copy.current!,
        wash: wash.current!,
        name: name.current!,
        word: word.current!,
        slot: slot.current!,
      }),
    [],
  );

  return (
    <section ref={track} id="home" className="hero-track">
      <div ref={stage} className="hero-stage">
        <svg aria-hidden="true" className="hero-beams" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f3f4ee" stopOpacity=".17" />
              <stop offset="1" stopColor="#f3f4ee" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points="-2,0 7,0 66,100 20,100" fill="url(#beam)" />
          <polygon points="102,0 93,0 34,100 80,100" fill="url(#beam)" />
        </svg>
        <div ref={wash} aria-hidden="true" className="hero-wash" />

        <h1 ref={name} className="name">
          <span className="sr-only">Ronak Kedia</span>
          <span ref={word} aria-hidden="true" className="name-word">
            <span>R</span>
            <span ref={slot} className="ball-slot">
              <FlatBall />
            </span>
            <span>N</span>
            <span>A</span>
            <span>K</span>
          </span>
          <span aria-hidden="true" className="name-word name-reflection">
            <span>R</span>
            <span className="ball-slot" />
            <span>N</span>
            <span>A</span>
            <span>K</span>
          </span>
        </h1>

        <div ref={copy} className="hero-copy">
          <p className="hero-statement">
            Full-stack developer. I like the problems where the rules get
            complicated.
          </p>
          <p className="text-[1.0625rem] leading-relaxed md:text-lg">
            Computer Science and Engineering, NIT Rourkela, class of 2029. Open
            to internships and freelance work.
          </p>
        </div>
      </div>
    </section>
  );
}
