import type { Metadata } from "next";
import Image from "next/image";
import { BallStop } from "@/components/cricket/BallStop";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CaseRide } from "@/components/cricket/CaseRide";
import { Entrances } from "@/components/ui/Entrances";
import { FlatBall } from "@/components/cricket/FlatBall";
import { GoldRing, rings } from "@/components/cricket/GoldRing";
import { Header } from "@/components/layout/Header";
import { Morph } from "@/components/ui/Morph";
import { PriceMove } from "@/components/projects/PriceMove";
import { SmartLink } from "@/components/ui/SmartLink";
import { StructuredData } from "@/components/ui/StructuredData";
import rksHome from "@/assets/images/rks-home.jpg";
import rksPhone from "@/assets/images/rks-phone.jpg";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { projectPageData } from "@/lib/structuredData";

const { rks, scorehigh } = projects;

export const metadata: Metadata = pageMetadata(rks.name, rks.description, rks.page);

const facts = [
  { label: "Role", value: "Sole developer" },
  { label: "Since", value: "May 2026" },
  { label: "Client", value: "A gold seller in Nepal" },
  { label: "Built with", value: "Next.js, TypeScript, Express, MongoDB" },
];

const built = ["Storefront", "Admin dashboard", "API", "Database", "Deployment"];

/** What can go wrong between the bag and the bill, in the order it happens. */
const troubles = [
  {
    trouble: "The gold rate changes while someone is paying.",
    answer:
      "The price is held for three minutes, with a fingerprint of everything behind it: the rate, weight, stones, making charge and tax. At checkout the server makes the fingerprint again. If the two differ, checkout stops until the customer has seen the new price.",
  },
  {
    trouble: "Two people want the last ring.",
    answer:
      "If the shop looked first and reserved second, both could get it. So the database does both in one step, and holds a ring only while one is still free. If anything in the bag is short, nothing is held.",
  },
  {
    trouble: "A phone loses signal and sends the order twice.",
    answer:
      "The first request may already have worked. The database allows one order for each bag, so the second request waits for the first and gets the same order back.",
  },
  {
    trouble: "The bill still has to match next year.",
    answer:
      "By then the gold rate has moved. Each order keeps its own copy of the weights, rates, stones, charges and tax, and the bill is made from that copy, never from today’s prices.",
  },
];

/** The side margin, where a small ball passes beside text. */
const margin = "right-[calc(var(--gutter)*-0.5-0.5rem)] w-4";
/** The same margin on every screen. */
const wideMargin = "right-[calc(var(--gutter)*-0.5-0.5rem)] w-4 md:right-[calc(var(--gutter)*-0.5-0.75rem)] md:w-6";

export default function RksJewellers() {
  return (
    <>
      <Header />
      <Entrances />
      <main id="main" tabIndex={-1} className="case">
        <CaseRide target=".case" />

        <section aria-labelledby="rks" className="section gold-1 case-shown">
          <div className="case-top">
            <h1 id="rks" className="project-title">
              {rks.name}
            </h1>
            <div>
              <p className="case-summary">
                A jewellery shop where the price changes with the gold rate, and
                every order still has to add up.
              </p>
              <ButtonLink href={rks.live} className="mt-7">
                Visit the shop
              </ButtonLink>
            </div>
            <span aria-hidden="true" className="case-ball">
              <FlatBall />
            </span>
          </div>

          <div data-lit className="case-stage">
            <GoldRing layer="back" {...rings.wide} className="ring-wide max-md:hidden" />
            <GoldRing layer="back" {...rings.phone} className="md:hidden" />
            <Morph name="rks-picture">
              <div className="rks-screens">
                <Image src={rksHome} loading="eager" fetchPriority="high" alt="Home page with entrances for retail and wholesale customers" sizes="(min-width: 768px) 66vw, 1px" className="rks-wide" />
                <Image src={rksPhone} loading="eager" fetchPriority="high" alt="The same home page on a phone" sizes="(min-width: 768px) 18vw, 60vw" className="rks-phone" />
              </div>
            </Morph>
            <GoldRing layer="front" {...rings.wide} className="ring-wide max-md:hidden" />
            <GoldRing layer="front" {...rings.phone} className="md:hidden" />
            <BallStop at={0.5} className="top-[27%] left-[108%] w-14 max-md:top-[calc(28.5%-1rem)] max-md:left-[calc(116.5%-1rem)] max-md:w-8" />
          </div>
          <dl data-lit className="case-facts">
            <BallStop at={0.6} land className="bottom-full left-[42%] w-12 max-md:left-auto max-md:right-1 max-md:w-10" />
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="label">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <BallStop at={0.55} className="bottom-28 max-md:right-1 max-md:w-4 md:bottom-6 md:left-[46%] md:w-12" />
        </section>

        <section aria-labelledby="problem" className="section gold-2">
          <BallStop at={0.45} className="top-[clamp(9rem,17vw,16rem)] right-[14%] w-14 max-md:top-24 max-md:right-5 max-md:w-10" />
          <h2 id="problem" className="section-heading">
            The problem
          </h2>
          <p className="case-statement read" data-ball-light>
            <BallStop at={0.5} className={`top-0 ${margin} md:hidden`} />
            Most shops type in a price. A jeweller can’t.
          </p>
          <div className="case-prose">
            <p>
              Gold has a new rate each day, and every piece has its own weight,
              purity, stones and making charge.
            </p>
          </div>
          <div className="relative">
            <BallStop at={0.55} className={`top-0 ${wideMargin} max-md:hidden`} />
            <PriceMove />
            <BallStop at={0.55} className={`-bottom-4 ${wideMargin}`} />
          </div>
          <div className="case-prose">
            <p>
              The rate comes from Nepal’s gold board. If the board can’t be read,
              the shop keeps using the last recorded rate for a limited time.
              After that it stops selling rather than guess.
            </p>
          </div>
          <BallStop at={0.55} className="right-1 bottom-24 w-4 md:hidden" />
          <BallStop at={0.55} className="bottom-4 left-[45%] w-12 max-md:hidden" />
        </section>

        <section aria-labelledby="part" className="section gold-3">
          <BallStop at={0.5} className="top-[clamp(8rem,15vw,14rem)] right-[12%] w-16 max-md:top-24 max-md:right-5 max-md:w-10" />
          <h2 id="part" className="section-heading">
            My part
          </h2>
          <div className="case-prose">
            <p className="read" data-ball-light>
              I approached the client myself, then designed and built everything.
            </p>
          </div>
          <ul className="built" data-ball-light>
            {built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <BallStop at={0.6} className="right-1 bottom-[45%] w-4 md:hidden" />
          <BallStop at={0.6} className="right-[16%] bottom-[18%] w-16 max-md:right-1 max-md:bottom-28 max-md:w-4" />
        </section>

        <section aria-labelledby="hardest" className="section gold-4">
          <div className="checks">
            <div className="checks-text">
              <BallStop at={0.5} className="top-1 right-0 w-10 lg:hidden" />
              <BallStop at={0.55} className={`top-28 ${margin} lg:hidden`} />
              <BallStop at={0.55} className={`-bottom-5 ${margin} lg:hidden`} />
              <h2 id="hardest" className="section-heading">
                The hardest part
              </h2>
              <div className="case-prose">
                <p>
                  No piece has a saved price. The shop works it out again in the
                  bag, at checkout and on the order, and every answer has to be
                  the same.
                </p>
                <p>
                  Meanwhile the gold rate moves, other people are buying, and
                  phones lose their connection. I reworked checkout more than any
                  other feature.
                </p>
              </div>
            </div>
            <ol className="checks-list" data-ball-light>
              {troubles.map(({ trouble, answer }, index) => (
                <li key={trouble} data-lit>
                  <BallStop at={0.55} className="check-ball" />
                  <h3>{trouble}</h3>
                  <p>{answer}</p>
                  {index === troubles.length - 1 && <BallStop at={0.55} className="check-ball check-ball-end" />}
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* The ball lands and gold spreads from it. Without script, simply gold. */}
        <section aria-labelledby="see" data-lit className="section case-end">
          <BallStop at={0.55} land className="-top-14 left-[72%] ml-[-1.75rem] w-14 max-md:-top-12 max-md:ml-[-1.5rem] max-md:w-12" />
          <h2 id="see" className="case-see">
            See it for yourself.
          </h2>
          <BallStop at={0.6} className={`top-[clamp(6rem,11vw,10rem)] ${wideMargin}`} />
          <SmartLink href={rks.live} className="case-address">
            rksjewellers.com
          </SmartLink>
          <nav aria-label="Next project" className="case-next">
            <SmartLink href="/#scorehigh">
              <span className="label">Next project</span>
              <Morph name="scorehigh-title">
                <span className="project-title project-title-big">{scorehigh.name}</span>
              </Morph>
            </SmartLink>
          </nav>
          <footer className="case-foot">
            <BallStop land className="right-[6%] bottom-full w-20 max-md:w-14" />
            <SmartLink href="/#work" className="text-link">
              All projects
            </SmartLink>
            <a href={`mailto:${site.email}`} className="text-link">
              {site.email}
            </a>
          </footer>
        </section>
      </main>
      <StructuredData data={projectPageData(rks.name, rks.description, rks.page)} />
    </>
  );
}
