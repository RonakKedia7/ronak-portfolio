import { FlatBall } from "./FlatBall";
import { NameWord } from "./NameWord";

/** The completed name. The ball is white here because a pink one would vanish. */
export function Footer() {
  return (
    <footer className="footer">
      <div className="name-final">
        <NameWord>
          <FlatBall tone="white" />
        </NameWord>
      </div>
      <a href="#home" className="text-link">
        Back to top
      </a>
    </footer>
  );
}
