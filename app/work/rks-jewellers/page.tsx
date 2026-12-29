import type { Metadata } from "next";
import Image from "next/image";
import { CaseSection, CaseStudy, Parts, Steps } from "@/components/CaseStudy";
import { Morph } from "@/components/Morph";
import rksHome from "@/content/images/rks-home.jpg";
import rksMetals from "@/content/images/rks-metals.jpg";
import rksPhone from "@/content/images/rks-phone.jpg";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

const { rks, vybe } = projects;

export const metadata: Metadata = pageMetadata(rks.name, rks.description, rks.page);

const checkout = [
  { title: "Hold the price", text: "The metal rate is locked for three minutes, together with a fingerprint of the rates, taxes and items it was based on." },
  { title: "Check nothing moved", text: "If the lock has run out or anything in the fingerprint has changed, checkout stops and the customer sees the new price." },
  { title: "Claim the bag", text: "From here a second request, such as a double click or another tab, can’t use the same bag." },
  { title: "Work out the total again", text: "The server recalculates everything and compares it with the total the customer agreed to. A difference stops the order." },
  { title: "Reserve every piece, or none", text: "All the items are reserved in one step. If one is short, the whole order stops and nothing is held." },
  { title: "Create one order", text: "The database allows one order for each bag. Repeating the request returns the order that already exists." },
];

const parts = [
  { title: "Storefront", text: "Next.js. Retail customers shop one metal purity at a time; wholesale customers ask for quotations." },
  { title: "Staff dashboard", text: "Next.js. Products, stock, orders, bills, quotations and customers." },
  { title: "API", text: "Express on Bun, with more than 240 routes. It works out every price; the browser never supplies one." },
  { title: "Database", text: "MongoDB. Each order keeps its own copy of the weights, rates and taxes used, so later changes never rewrite it." },
];

export default function RksJewellers() {
  return (
    <CaseStudy
      title={rks.name}
      summary="A jewellery shop where the price changes with the gold rate, and every order still has to add up."
      accent="gold"
      links={[{ label: "Visit the shop", href: rks.live }]}
      facts={[
        { label: "Role", value: "Sole developer" },
        { label: "Since", value: "May 2026" },
        { label: "Client", value: "A gold seller in Nepal" },
        { label: "Built with", value: "Next.js, TypeScript, Express, MongoDB" },
      ]}
      next={{ name: vybe.name, href: vybe.page, morph: "vybe-title" }}
      media={
        <figure className="case-screens">
          <Morph name="rks-screen">
            <Image src={rksHome} alt="Home page with entrances for retail and wholesale customers" sizes="(min-width: 768px) 70vw, 92vw" priority />
          </Morph>
          <Image src={rksPhone} alt="The same home page on a phone" sizes="(min-width: 768px) 18vw, 44vw" />
        </figure>
      }
    >
      <CaseSection title="The problem">
        <p>
          Most shops type in a price. A jeweller can’t: gold has a new rate
          each day, and every piece has its own weight, purity, stones and
          making charge.
        </p>
        <p className="equation">
          <span>net weight × today’s rate for that purity</span>
          <span>+ stones</span>
          <span>+ making charge</span>
          <span>= price</span>
        </p>
        <p>
          The rate comes from Nepal’s gold board. If the board can’t be read,
          the shop keeps using the last recorded rate for a limited time. After
          that it stops selling rather than guess.
        </p>
      </CaseSection>

      <CaseSection title="My part">
        <p>
          I approached the client myself, then designed and built everything:
          the storefront, the staff dashboard, the API, the database and the
          deployment.
        </p>
      </CaseSection>

      <CaseSection title="The hardest part">
        <p>
          Checkout has to be right even when the rate changes halfway through,
          two people want the last piece, or a phone loses its connection and
          sends the same order again. It goes through six steps.
        </p>
        <Steps items={checkout} />
        <p>
          If the server stops in the middle, the claimed bag is recovered after
          five minutes, so nobody’s bag stays stuck.
        </p>
      </CaseSection>

      <CaseSection title="How it works">
        <p>Three separate applications share one API and one database.</p>
        <Parts items={parts} />
        <p>
          Every change goes through automated checks, which fail if tests cover
          less than 75% of the backend.
        </p>
      </CaseSection>

      <figure className="case-screens case-screens-one">
        <Image src={rksMetals} alt="Page where customers choose a metal, from 12 to 24 karat gold" sizes="92vw" />
        <figcaption className="caption">Customers pick a purity first, because it decides both the pieces and the price.</figcaption>
      </figure>

      <CaseSection title="Where it stands">
        <p>The shop is online, with demo products standing in for the real catalogue.</p>
      </CaseSection>
    </CaseStudy>
  );
}
