/** Row-major 3x3 rotations: just enough to roll one ball. */
type Matrix = number[];

const multiply = (a: Matrix, b: Matrix): Matrix =>
  a.map((_, i) => {
    const row = i - (i % 3);
    return a[row] * b[i % 3] + a[row + 1] * b[(i % 3) + 3] + a[row + 2] * b[(i % 3) + 6];
  });

function about(x: number, y: number, z: number, angle: number): Matrix {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;
  return [
    t * x * x + c, t * x * y - s * z, t * x * z + s * y,
    t * x * y + s * z, t * y * y + c, t * y * z - s * x,
    t * x * z - s * y, t * y * z + s * x, t * z * z + c,
  ];
}

/** Resting pose: the seam faces the viewer, tilted like a leg-spinner's. */
const REST = multiply(about(0, 0, 1, 0.31), about(0, 1, 0, 0.27));

/** Axis the ball rolls around once it leaves the name. */
const AXIS = [0.82, 0.41, 0.4] as const;
const AXIS_LENGTH = Math.hypot(...AXIS);

export function ballTurn(out: Float32Array, yaw: number, pitch: number, spin: number) {
  const spun = about(AXIS[0] / AXIS_LENGTH, AXIS[1] / AXIS_LENGTH, AXIS[2] / AXIS_LENGTH, spin);
  out.set(multiply(multiply(about(0, 1, 0, yaw), about(1, 0, 0, pitch)), multiply(spun, REST)));
}
