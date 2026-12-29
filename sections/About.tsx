import { BallStop } from "@/components/BallStop";
import { Section } from "@/components/Section";

export function About() {
  return (
    <Section id="about" className="step-1">
      {/* A right-arm leg break: drifts right, dips, lands and turns left. */}
      <BallStop at={0.42} className="top-[16%] right-[24%] w-14 max-md:top-[9.25rem] max-md:right-[14%] max-md:w-12" />
      <BallStop at={0.5} className="top-[19rem] right-1 w-4 md:hidden" />
      <BallStop at={0.55} className="bottom-28 right-1 w-4 md:hidden" />
      <BallStop at={0.5} className="top-[30%] right-[14%] w-14 max-md:hidden" />
      <BallStop at={0.62} hop={70} land className="top-[44%] right-[20%] w-14 max-md:hidden" />
      <p className="lead read" data-ball-light>
        I went to school in Kathmandu and now study computer science at NIT
        Rourkela. I like owning a product from end to end.
      </p>
      <div className="about-more">
        <p className="read" data-ball-light>
          For RKS Jewellers, a jeweller in Nepal, that meant building the shop,
          the staff dashboard, the API behind them and the deployment.
        </p>
        <p className="read" data-ball-light>Away from the keyboard, I bat left-handed and bowl leg spin.</p>
      </div>
    </Section>
  );
}
