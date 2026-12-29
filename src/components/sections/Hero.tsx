"use client";

import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { FlatBall } from "@/components/cricket/FlatBall";
import { LitName } from "@/components/cricket/LitName";
import { site } from "@/content/site";
import { createCoverDrive } from "@/motion/scenes/coverDrive";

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
    <section ref={track} id="home" data-section className="hero-track">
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
          <LitName ref={word} slotRef={slot}>
            <FlatBall halo />
          </LitName>
          <LitName className="name-reflection" />
        </h1>

        <div ref={copy} className="hero-copy">
          <p className="hero-statement">
            Full-stack developer. I like the problems where the rules get
            complicated.
          </p>
          <div>
            <p className="text-[1.0625rem] leading-relaxed md:text-lg">
              <span className="max-md:hidden">Computer Science and Engineering, </span>
              NIT Rourkela, class of 2029. Open to internships and freelance
              work.
            </p>
            <div className="mt-6 flex gap-3">
              <ButtonLink href="#work">View work</ButtonLink>
              <ButtonLink href={site.resume} outline>
                Resume
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
