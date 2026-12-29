export const clamp = (value: number, low = 0, high = 1) => Math.min(Math.max(value, low), high);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => t * t * (3 - 2 * t);
/** Frame-rate independent smoothing. */
export const chase = (from: number, to: number, speed: number, dt: number) => mix(to, from, Math.exp(-speed * dt));
