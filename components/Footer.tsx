import { FlatBall } from "./FlatBall";
import { BallStop } from "./BallStop";
import { NameWord } from "./NameWord";

/** The completed name. The ball is white here because a pink one would vanish. */
export function Footer() {
  return (
    <footer className="footer">
      <div className="name-final">
        <NameWord>
          <FlatBall tone="white" />
          <BallStop className="inset-0 w-full" />
        </NameWord>
      </div>
      <a href="#home" className="text-link">
        Back to top
      </a>
      <p className="sr-only">Ronak Kedia</p>
      <p aria-hidden="true" className="name-last">
        KEDIA
      </p>
    </footer>
  );
}
