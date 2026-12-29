type Props = {
  /** Position and size, as classes. The box is the ball: its width is the ball's width. */
  className?: string;
  /** How far down the screen the ball is when it gets here, from 0 to 1. */
  at?: number;
  /** Height in pixels of the hop from here to the next stop. */
  hop?: number;
  /** The ball touches the ground here, and light spreads from it. */
  land?: boolean;
  /** Stands for a whole scene, which places the ball itself. */
  scene?: "ring" | "finish";
};

/** An unseen mark in the layout that the travelling ball passes through. */
export function BallStop({ className = "", at = 0.55, hop, land, scene }: Props) {
  return (
    <span
      aria-hidden="true"
      data-stop={at}
      data-hop={hop}
      data-land={land ? "" : undefined}
      data-scene={scene}
      className={`ball-stop ${className}`}
    />
  );
}
