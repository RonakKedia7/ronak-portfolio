import Image from "next/image";
import type { ReactNode } from "react";
import scorecard from "@/assets/images/scorehigh-scorecard.jpg";
import scoring from "@/assets/images/scorehigh-scoring.jpg";

const sizes = "(min-width: 1024px) 22vw, (min-width: 768px) 19rem, 72vw";

/**
 * ScoreHigh's scoring buttons and its scorecard from the same match. The
 * travelling ball passes between them, and the scorecard lights up.
 */
export function ScoreScreens({ children }: { children?: ReactNode }) {
  return (
    <figure className="score-screens">
      <div data-lit data-once className="score-pair">
        <div data-ball-light className="app-screen">
          <Image src={scoring} alt="ScoreHigh while scoring: RCB are 35 for 1 after 2.2 overs, above buttons for runs, wickets, extras and undo" sizes={sizes} />
        </div>
        <div data-ball-light className="app-screen app-scorecard">
          <Image src={scorecard} alt="The scorecard of the same match, with batting and bowling figures" sizes={sizes} />
        </div>
        {children}
      </div>
      <figcaption className="caption">Tap what happened, and the scorecard updates itself.</figcaption>
    </figure>
  );
}
