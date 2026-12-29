import type { ReactNode } from "react";
import { BallStop } from "@/components/cricket/BallStop";
import { Crease } from "@/components/cricket/Crease";
import { Section } from "@/components/layout/Section";
import { SmartLink } from "@/components/ui/SmartLink";
import { achievements, education, roles, skills } from "@/content/experience";

/** One bounce of the ball lands on the line above each group. */
function Group({ title, hop, first, children }: { title: string; hop: number; first?: boolean; children: ReactNode }) {
  return (
    <div className="group-row" data-lit data-vary="21 30 62 95">
      {first && <BallStop className="-top-32 left-[55%] w-12 max-md:left-auto max-md:right-0 max-md:w-9" />}
      <BallStop at={0.58} hop={hop} land className="bottom-full left-[var(--landed)] w-12 -translate-x-1/2 max-md:hidden" />
      {/* Phones: a full-size bounce on the line, then small down the margin beside the text. */}
      <BallStop at={0.58} land className="bottom-full left-[var(--landed)] w-10 -translate-x-1/2 md:hidden" />
      <BallStop at={0.52} className="top-14 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
      <BallStop at={0.52} hop={hop / 5} className="bottom-0 right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:hidden" />
      <h3 className="group-title">{title}</h3>
      {children}
    </div>
  );
}

export function Experience() {
  return (
    <Section id="experience" className="step-4">
      <Crease />
      <Group title="Experience" hop={150} first>
        <ul className="entries">
          {[...roles, education].map(({ title, place, dates, text }) => (
            <li key={place + title}>
              <div>
                <h4>{place}</h4>
                <p className="label">{dates}</p>
              </div>
              <div>
                <p className="font-semibold">{title}</p>
                <p className="text-haze">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Group>
      <Group title="Achievements" hop={120}>
        <ul className="figures">
          {achievements.map(({ figure, text, link }) => (
            <li key={figure}>
              <p className="figure">{figure}</p>
              <p>{text}</p>
              {link && (
                <SmartLink href={link.href} className="text-link font-semibold">
                  {link.label}
                  <span className="sr-only"> on LeetCode</span>
                </SmartLink>
              )}
            </li>
          ))}
        </ul>
      </Group>
      <Group title="Skills" hop={90}>
        <dl className="skills">
          {skills.map(({ group, items }) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>
                <ul className="skill-items" data-ball-light>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Group>
      {/* Pitches once more before the last shot. */}
      <Crease end at={0.7} />
    </Section>
  );
}
