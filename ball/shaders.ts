/* Colours leave every shader premultiplied, with alpha at least as large as the
   brightest channel, so light adds to the dark page and tints white letters. */

const PIXELS = /* glsl */ `#version 300 es
precision highp float;
uniform vec2 uView;
vec4 toClip(vec2 p) {
  vec2 c = p / uView * 2.0 - 1.0;
  return vec4(c.x, -c.y, 0.0, 1.0);
}
`;

const FRAGMENT = /* glsl */ `#version 300 es
precision highp float;
out vec4 outColor;
const vec3 PINK = vec3(1.0, 0.243, 0.471);
const vec3 LAMP = vec3(0.953, 0.957, 0.933);
/* The last section is pink, so everything there turns to white light. */
uniform float uPinkFrom;
/* The light the ball leaves: pink, or gold on the jeweller's page. */
uniform vec3 uLight;
float white(float down) { return smoothstep(uPinkFrom - 1.0, uPinkFrom + 1.0, down); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec4 light(vec3 c) {
  // A little noise hides banding in the dark gradients.
  c = max(c + (hash(gl_FragCoord.xy) - 0.5) / 255.0 * step(0.001, max(c.r, max(c.g, c.b))), 0.0);
  return vec4(min(c, 1.0), min(max(c.r, max(c.g, c.b)), 1.0));
}
`;

export const quadVertex = /* glsl */ `${PIXELS}
in vec2 position;
uniform vec2 uCenter;
uniform vec2 uHalf;
out vec2 vAt;
out float vDown;
void main() {
  vAt = position;
  vec2 at = uCenter + vec2(position.x, -position.y) * uHalf;
  vDown = at.y;
  gl_Position = toClip(at);
}
`;

export const glowFragment = /* glsl */ `${FRAGMENT}
in vec2 vAt;
in float vDown;
uniform float uStrength;
uniform float uCore;
void main() {
  float d = clamp(1.0 - length(vAt), 0.0, 1.0);
  float soft = d * d;
  vec3 c = mix(mix(PINK, uLight, 0.45), LAMP * 0.4, white(vDown)) * soft + vec3(0.9, 1.0, 0.78) * pow(d, 9.0) * uCore;
  outColor = light(c * uStrength);
}
`;

/** One leather sphere, drawn analytically on a square. */
export const ballFragment = /* glsl */ `${FRAGMENT}
in vec2 vAt;
in float vDown;
uniform mat3 uTurn;
uniform float uGlow;

float grain(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  vec2 o = vec2(0.0, 1.0);
  float z = 0.0;
  for (int k = 0; k < 2; k++) {
    vec2 q = i.xy + (i.z + float(k)) * vec2(37.0, 17.0);
    float n = mix(mix(hash(q), hash(q + o.yx), f.x), mix(hash(q + o.xy), hash(q + o.yy), f.x), f.y);
    z += n * (k == 0 ? 1.0 - f.z : f.z);
  }
  return z;
}

float line(float d, float w, float aa) { return 1.0 - smoothstep(w - aa, w + aa, abs(d)); }

void main() {
  float d = length(vAt);
  float aa = fwidth(d);
  float edge = 1.0 - smoothstep(1.0 - 1.5 * aa, 1.0, d);
  if (edge <= 0.0) { outColor = vec4(0.0); return; }
  vec3 n = vec3(vAt, sqrt(max(1.0 - d * d, 0.0)));
  vec3 s = uTurn * n;

  // Latitude from the seam, and distance along it.
  float lat = asin(clamp(s.x, -1.0, 1.0));
  float along = atan(s.z, s.y);
  float la = max(fwidth(lat), 0.002);

  // The seam stands slightly proud of the leather.
  float ridge = 1.0 - smoothstep(0.07, 0.2, abs(lat));
  float slope = ridge * smoothstep(0.0, 0.2, abs(lat)) * sign(lat);
  vec3 bumped = normalize(n + transpose(uTurn) * vec3(slope * 0.35, 0.0, 0.0));
  bumped = normalize(bumped + (grain(s * 26.0) - 0.5) * 0.09);

  vec3 key = normalize(vec3(-0.45, 0.62, 0.72));
  float lit = dot(bumped, key) * 0.5 + 0.5;
  float pale = white(vDown);
  vec3 c = mix(mix(vec3(0.42, 0.05, 0.17), vec3(0.5, 0.49, 0.49), pale), mix(vec3(0.79, 0.13, 0.33), vec3(0.77, 0.77, 0.75), pale), smoothstep(0.08, 0.42, lit));
  c = mix(c, mix(PINK, LAMP, pale), smoothstep(0.38, 0.72, lit));
  c = mix(c, mix(vec3(1.0, 0.54, 0.69), vec3(1.0), pale), smoothstep(0.8, 1.0, lit) * 0.75);
  c *= 0.97 + grain(s * 9.0) * 0.06;

  // Quarter seams: the faint join on each half.
  float quarter = line(s.z, 0.006, max(fwidth(s.z), 0.002)) * step(0.34, abs(lat));
  c = mix(c, c * 0.62, quarter * 0.6);

  // Centre join and three rows of stitches on each side.
  vec3 thread = vec3(0.085, 0.02, 0.05);
  c = mix(c, thread, line(lat, 0.012, la));
  float beat = along * 11.5;
  float beatAa = max(min(fwidth(beat), fwidth(beat + 1.0)), 0.001);
  float rows = 0.0;
  for (int i = 0; i < 3; i++) {
    float at = 0.062 + float(i) * 0.047;
    float tick = abs(fract(beat + abs(lat) * 1.6 + float(i) * 0.33) - 0.5);
    float dash = 1.0 - smoothstep(0.2 - beatAa, 0.2 + beatAa, tick);
    dash = mix(dash, 0.4, smoothstep(0.35, 0.8, beatAa));
    rows = max(rows, line(abs(lat) - at, 0.0145, la) * dash);
  }
  c = mix(c, thread, rows * 0.88);

  float shine = pow(max(dot(reflect(-key, bumped), vec3(0.0, 0.0, 1.0)), 0.0), 34.0);
  c += vec3(0.6, 1.0, 0.75) * shine * 0.5;
  c += PINK * pow(1.0 - n.z, 3.0) * mix(0.28, 0.12, pale);
  c *= mix(0.62, 1.0, uGlow);
  outColor = vec4(min(c, 1.0) * edge, edge);
}
`;

/** Ribbon whose points already sit in stage pixels. */
export const trailVertex = /* glsl */ `${PIXELS}
in vec2 position;
in vec2 life;
uniform float uTop;
out vec2 vLife;
out float vDown;
void main() {
  vLife = life;
  vDown = position.y + uTop;
  gl_Position = toClip(position + vec2(0.0, uTop));
}
`;

export const trailFragment = /* glsl */ `${FRAGMENT}
in vec2 vLife;
in float vDown;
void main() {
  float across = 1.0 - vLife.y * vLife.y;
  float fade = pow(1.0 - vLife.x, 1.7);
  vec3 c = mix(uLight, LAMP, white(vDown)) * across * fade * 0.85;
  c += vec3(1.0, 0.8, 0.88) * pow(max(across, 0.0), 5.0) * pow(1.0 - vLife.x, 5.0) * 0.5;
  outColor = light(c);
}
`;

/** A flat ring of light, spreading on the ground where the ball lands. */
export const rippleFragment = /* glsl */ `${FRAGMENT}
in vec2 vAt;
in float vDown;
uniform float uRipple;
void main() {
  float d = length(vAt);
  float at = mix(0.15, 0.9, 1.0 - pow(1.0 - uRipple, 2.5));
  float band = exp(-pow((d - at) / 0.07, 2.0)) + 0.35 * (1.0 - smoothstep(0.0, at, d));
  vec3 c = mix(uLight, LAMP, white(vDown)) * band * pow(1.0 - uRipple, 1.6) * (1.0 - smoothstep(0.9, 1.0, d));
  outColor = light(c);
}
`;

/** The bat, seen only as the light it leaves behind. */
export const swingVertex = /* glsl */ `${PIXELS}
in vec2 position;
in vec4 at;
uniform vec2 uCenter;
out vec4 vAtSwing;
void main() {
  vAtSwing = at;
  gl_Position = toClip(uCenter + position);
}
`;

export const swingFragment = /* glsl */ `${FRAGMENT}
in vec4 vAtSwing;
uniform float uHead;
uniform float uFade;
void main() {
  float along = vAtSwing.x, strand = vAtSwing.y;
  // Outer strands trail behind the leading edge.
  float head = uHead * 1.14 - (1.0 - strand) * 0.14;
  float behind = head - along;
  float shown = smoothstep(0.0, 0.012, behind);
  float hot = exp(-behind * 11.0) * shown;
  float base = 0.06 + 0.5 * pow(strand, 2.2);
  vec3 tint = mix(LAMP, PINK, step(0.78, strand));
  vec3 c = tint * base * shown * pow(1.0 - uFade, 1.6);
  c += mix(tint, vec3(1.0), 0.6) * hot * (0.25 + 0.6 * strand) * (1.0 - uFade);
  // Soft edges, one pixel wide, so thin strands stay smooth on any screen.
  float inside = vAtSwing.w * (1.0 - abs(vAtSwing.z));
  outColor = light(c * clamp(inside, 0.0, 1.0));
}
`;

export const dustVertex = /* glsl */ `${PIXELS}
in vec4 seed;
uniform vec2 uCenter;
uniform float uReach;
uniform float uDust;
uniform float uDpr;
out vec2 vSeed;
void main() {
  float ease = 1.0 - pow(1.0 - uDust, 3.0);
  vec2 away = vec2(cos(seed.x), sin(seed.x) * 0.8) * seed.y * uReach * ease;
  away.y += uDust * uDust * uReach * 0.35;
  gl_Position = toClip(uCenter + away);
  gl_PointSize = (2.0 + seed.z * 6.0) * uDpr;
  vSeed = vec2(seed.w, seed.z);
}
`;

export const dustFragment = /* glsl */ `${FRAGMENT}
in vec2 vSeed;
uniform float uDust;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  float a = (1.0 - smoothstep(0.55, 1.0, d)) * pow(1.0 - uDust, 1.4) * (0.5 + 0.5 * vSeed.x);
  outColor = light(mix(LAMP, PINK, step(0.6, vSeed.x)) * a);
}
`;
