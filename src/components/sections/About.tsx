import Image from "next/image";
import portrait from "@/assets/images/ronak-kedia.webp";
import { BallStop } from "@/components/cricket/BallStop";
import { Crease } from "@/components/cricket/Crease";
import { Section } from "@/components/layout/Section";
import { playerCard } from "@/content/experience";

export function About() {
  return (
    <Section id="about" className="step-1">
      <Crease />
      <BallStop at={0.42} className="top-[9.25rem] right-[14%] w-12 md:hidden" />
      <BallStop at={0.5} className="top-[19rem] right-1 w-4 md:hidden" />
      <p className="about-statement read" data-ball-light>
        I like taking a product all the way, from a blank page to something
        people use.
      </p>
      <div className="about-body">
        <div className="about-prose">
          <p className="read" data-ball-light>
            I work on every layer: the screens, the server behind them, the
            database and the deployment. My favourite part comes once the easy
            cases are done and only the awkward ones are left.
          </p>
          <p className="read" data-ball-light>
            I learn new tools by building something real with them.
          </p>
        </div>
        <div className="player-card" data-lit>
          {/* Stands on the card's line. A right-arm leg break goes round behind: drifts right, dips and turns left. */}
          <div className="portrait" data-lit>
            <BallStop at={0.45} className="top-[10%] left-[8%] w-14 max-md:hidden" />
            <BallStop at={0.5} className="top-[36%] -right-4 w-14 max-md:hidden" />
            <BallStop at={0.55} className="top-[8%] left-[calc(100%+0.25rem)] w-10 md:hidden" />
            <Image src={portrait} alt="Ronak Kedia, smiling, in glasses and a dark blazer" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 40vw, 72vw" />
          </div>
          <BallStop at={0.62} land className="-left-7 bottom-full w-14 max-md:hidden" />
          {/* Phones: small down the margin except for the bounce between the text and the card. */}
          <BallStop at={0.6} land className="right-1 bottom-full w-10 md:hidden" />
          <BallStop at={0.55} className="right-[calc(var(--gutter)*-0.5-0.5rem)] top-1 w-4 md:hidden" />
          <dl>
            {playerCard.map(({ label, value }) => (
              <div key={label}>
                <dt className="label">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <BallStop at={0.62} className="top-10 right-[calc(41.6%+0.25rem)] w-10 max-lg:right-[calc(50%+0.75rem)] max-md:hidden" />
        <BallStop at={0.6} className="right-[calc(41.6%+0.25rem)] bottom-0 w-10 max-lg:right-[calc(50%+0.75rem)] max-md:hidden" />
      </div>
      <BallStop at={0.55} className="right-1 bottom-28 w-4 md:hidden" />
    </Section>
  );
}
