import { Geometry, Mesh, Program, Renderer } from "ogl";
import {
  ballFragment,
  dustFragment,
  dustVertex,
  glowFragment,
  quadVertex,
  rippleFragment,
  swingFragment,
  swingVertex,
  trailFragment,
  trailVertex,
} from "./shaders";
import type { BallFrame, BallRenderer, Point, TrailPoint } from "./types";

const TRAIL_POINTS = 48;
const STRANDS = 26;
const STRAND_STEPS = 72;
const DUST = 80;
/** Share of the last arc drawn before it meets the ball. */
const SIX_CONTACT = 0.35;

/** Largest number of real pixels drawn per page pixel, for each quality level. */
const SHARPNESS = [2, 1.5, 1] as const;

type Curve = readonly [Point, Point, Point, Point];

function onCurve([a, b, c, d]: Curve, t: number): Point {
  const u = 1 - t;
  const [w0, w1, w2, w3] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  return {
    x: a.x * w0 + b.x * w1 + c.x * w2 + d.x * w3,
    y: a.y * w0 + b.y * w1 + c.y * w2 + d.y * w3,
  };
}

/** Left-hander's cover drive as light: down from the left, through the ball, up to the right. */
function strandCurves(s: number, contact: Point, w: number, h: number): [Curve, Curve] {
  const sy = h / 900;
  const sx = Math.max(w / 1440, sy * 0.55);
  const p = (x: number, y: number): Point => ({ x: (x - 778) * sx, y: (y - 650) * sy });
  const top = -contact.y - 40;
  const meet = p(766 + s * 16, 652 - s * 4);
  const into = p(390 + s * 150, 872 - s * 120);
  const out = { x: meet.x * 2 - into.x, y: meet.y * 2 - into.y };
  return [
    [{ x: p(290 + s * 150, 0).x, y: top }, p(40 + s * 230, 420 + s * 60), into, meet],
    [meet, out, p(1160 - s * 60, 330 - s * 40), { x: p(1200 - s * 110, 0).x, y: top }],
  ];
}

type Strand = (t: number) => Point;

function driveStrand(s: number, contact: Point, w: number, h: number): Strand {
  const curves = strandCurves(s, contact, w, h);
  return (t) => (t < 0.5 ? onCurve(curves[0], t * 2) : onCurve(curves[1], t * 2 - 1));
}

/** The last shot: down from the left, through the ball, then a full loop overhead. */
function sixStrand(s: number, contact: Point, w: number, h: number): Strand {
  const sy = h / 900;
  const sx = Math.max(w / 1440, sy * 0.5);
  const meet = { x: (s * 14 - 7) * sx, y: (s * 10 - 5) * sy };
  const down: Curve = [
    { x: (-520 + s * 130) * sx, y: -contact.y - 40 },
    { x: (-680 + s * 170) * sx, y: (-190 + s * 30) * sy },
    { x: (-330 + s * 110) * sx, y: meet.y + (26 - s * 20) * sy },
    meet,
  ];
  const rx = (235 + s * 95) * sx;
  const ry = Math.min((235 + s * 65) * sy, contact.y * 0.46);
  return (t) => {
    if (t < SIX_CONTACT) return onCurve(down, t / SIX_CONTACT);
    const turn = ((t - SIX_CONTACT) / (1 - SIX_CONTACT)) * Math.PI * 1.9;
    const grow = 1 + 0.1 * turn;
    const y = meet.y - ry + ry * Math.cos(turn) * grow;
    // Leans back, as the follow-through does.
    return { x: meet.x + rx * Math.sin(turn) * grow - (meet.y - y) * 0.2, y };
  };
}

function swingGeometry(strand: typeof driveStrand, contact: Point, w: number, h: number) {
  const steps = STRAND_STEPS + 1;
  const position = new Float32Array(STRANDS * steps * 4);
  const at = new Float32Array(STRANDS * steps * 8);
  const index = new Uint16Array(STRANDS * STRAND_STEPS * 6);
  let v = 0;
  let i = 0;
  for (let k = 0; k < STRANDS; k++) {
    const s = k / (STRANDS - 1);
    const point = strand(s, contact, w, h);
    // Half the strand's width, plus half a pixel of soft edge.
    const half = (0.7 + s * 1.5) * (w < 768 ? 0.7 : 1) + 0.5;
    for (let j = 0; j < steps; j++, v += 4) {
      const t = j / STRAND_STEPS;
      const here = point(t);
      const a = point(Math.max(t - 0.004, 0));
      const b = point(Math.min(t + 0.004, 1));
      const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const nx = (-(b.y - a.y) / length) * half;
      const ny = ((b.x - a.x) / length) * half;
      position.set([here.x + nx, here.y + ny, here.x - nx, here.y - ny], v);
      at.set([t, s, 1, half, t, s, -1, half], v * 2);
      if (j < STRAND_STEPS) {
        const n = v / 2;
        index.set([n, n + 1, n + 2, n + 1, n + 3, n + 2], i);
        i += 6;
      }
    }
  }
  return { position, at, index };
}

/** Repeatable scatter, so the dust looks the same on every visit. */
function dustSeeds() {
  let seed = 7;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const data = new Float32Array(DUST * 4);
  for (let i = 0; i < DUST; i++) {
    data.set([-Math.PI * (0.04 + 0.92 * next()), 0.12 + 0.88 * next() ** 1.5, next() ** 2, next()], i * 4);
  }
  return data;
}

/** The colour of the light the ball leaves behind it. */
const LIGHTS = { pink: [1, 0.243, 0.471], gold: [1, 0.72, 0.27] } as const;

export function createGlBall(host: HTMLElement, onLost: () => void, light: keyof typeof LIGHTS = "pink"): BallRenderer {
  const canvas = document.createElement("canvas");
  canvas.className = "ball-canvas";
  canvas.setAttribute("aria-hidden", "true");

  // Throws when WebGL 2 is missing; the caller then uses the drawn ball.
  if (typeof WebGL2RenderingContext === "undefined") throw new Error("WebGL 2 is not available");
  const renderer = new Renderer({ canvas, alpha: true, premultipliedAlpha: true, depth: false, webgl: 2 });
  if (!renderer.isWebgl2) throw new Error("WebGL 2 is not available");
  const { gl } = renderer;
  const compiled: Program[] = [];

  const view = { value: [1, 1] };
  const pinkFrom = { value: 1e6 };
  const lightColour = { value: [...LIGHTS[light]] };
  const program = (vertex: string, fragment: string, uniforms: Record<string, { value: unknown }>) => {
    const made = new Program(gl, {
      vertex,
      fragment,
      uniforms: { uView: view, uPinkFrom: pinkFrom, uLight: lightColour, ...uniforms },
      transparent: true,
      depthTest: false,
      depthWrite: false,
      cullFace: false,
    });
    if (!gl.getProgramParameter(made.program, gl.LINK_STATUS)) throw new Error("Ball shader failed to build");
    compiled.push(made);
    return made;
  };

  const square = new Geometry(gl, { position: { size: 2, data: new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]) } });
  const quad = (made: Program) => new Mesh(gl, { geometry: square, program: made, mode: gl.TRIANGLE_STRIP });

  const glow = quad(
    program(quadVertex, glowFragment, {
      uCenter: { value: [0, 0] },
      uHalf: { value: [1, 1] },
      uStrength: { value: 0 },
      uCore: { value: 0 },
    }),
  );
  const ball = quad(
    program(quadVertex, ballFragment, {
      uCenter: { value: [0, 0] },
      uHalf: { value: [1, 1] },
      uTurn: { value: new Float32Array(9) },
      uGlow: { value: 1 },
    }),
  );

  const trailData = new Float32Array(TRAIL_POINTS * 4);
  const trailLife = new Float32Array(TRAIL_POINTS * 4);
  const trailShape = new Geometry(gl, {
    position: { size: 2, data: trailData, usage: gl.DYNAMIC_DRAW },
    life: { size: 2, data: trailLife, usage: gl.DYNAMIC_DRAW },
  });
  const trail = new Mesh(gl, {
    geometry: trailShape,
    program: program(trailVertex, trailFragment, { uTop: { value: 0 } }),
    mode: gl.TRIANGLE_STRIP,
  });

  const swingProgram = program(swingVertex, swingFragment, {
    uCenter: { value: [0, 0] },
    uHead: { value: 0 },
    uFade: { value: 0 },
  });
  const arcs: Record<BallFrame["arc"], Mesh | null> = { drive: null, six: null };
  function shapeArc(kind: BallFrame["arc"], contact: Point | null) {
    arcs[kind]?.geometry.remove();
    arcs[kind] = null;
    if (!contact) return;
    const shape = swingGeometry(kind === "six" ? sixStrand : driveStrand, contact, width, stageHeight);
    arcs[kind] = new Mesh(gl, {
      geometry: new Geometry(gl, {
        position: { size: 2, data: shape.position },
        at: { size: 4, data: shape.at },
        index: { data: shape.index },
      }),
      program: swingProgram,
    });
  }

  const ripple = quad(
    program(quadVertex, rippleFragment, {
      uCenter: { value: [0, 0] },
      uHalf: { value: [1, 1] },
      uRipple: { value: 0 },
    }),
  );

  const dust = new Mesh(gl, {
    geometry: new Geometry(gl, { seed: { size: 4, data: dustSeeds() } }),
    program: program(dustVertex, dustFragment, {
      uCenter: { value: [0, 0] },
      uReach: { value: 1 },
      uDust: { value: 0 },
      uDpr: { value: 1 },
    }),
    mode: gl.POINTS,
  });

  let level = 0;
  let width = 1;
  let height = 1;
  let stageHeight = 1;

  const lost = (event: Event) => {
    event.preventDefault();
    onLost();
  };
  canvas.addEventListener("webglcontextlost", lost);
  host.append(canvas);

  const applySize = () => {
    renderer.dpr = Math.min(window.devicePixelRatio || 1, SHARPNESS[level] ?? 1);
    renderer.setSize(width, height);
    view.value = [width, height];
    dust.program.uniforms.uDpr.value = renderer.dpr;
  };

  function drawGlow(x: number, y: number, halfX: number, halfY: number, strength: number, core = 0) {
    if (strength <= 0.002) return;
    const u = glow.program.uniforms;
    u.uCenter.value = [x, y];
    u.uHalf.value = [halfX, halfY];
    u.uStrength.value = strength;
    u.uCore.value = core;
    glow.draw();
  }

  function drawTrail(points: readonly TrailPoint[], now: number, seconds: number, top: number) {
    const count = Math.min(points.length, TRAIL_POINTS);
    if (count < 2) return;
    const first = points.length - count;
    for (let i = 0; i < count; i++) {
      const p = points[first + i];
      const a = points[Math.max(first + i - 1, first)];
      const b = points[Math.min(first + i + 1, points.length - 1)];
      const length = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const age = Math.min((now - p.time) / seconds, 1);
      const half = p.r * 0.86 * (1 - age * 0.75);
      const nx = (-(b.y - a.y) / length) * half;
      const ny = ((b.x - a.x) / length) * half;
      trailData.set([p.x + nx, p.y + ny, p.x - nx, p.y - ny], i * 4);
      trailLife.set([age, 1, age, -1], i * 4);
    }
    trailShape.attributes.position.needsUpdate = true;
    trailShape.attributes.life.needsUpdate = true;
    trailShape.setDrawRange(0, count * 2);
    trail.program.uniforms.uTop.value = top;
    trail.draw();
  }

  function draw(f: BallFrame) {
    renderer.bindFramebuffer();
    renderer.setViewport(gl.canvas.width, gl.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    pinkFrom.value = f.pinkFrom;
    const top = f.stageTop;
    const { x, r } = f.ball;
    const y = f.ball.y + f.ballTop;
    const seen = x > -r * 3 && x < width + r * 3 && y > -r * 3 && y < height + r * 3;

    drawGlow(x, f.floor.y + top, f.floor.radius, f.floor.radius * 0.33, f.floor.strength);
    if (f.ripple.progress > 0 && f.ripple.progress < 1) {
      const u = ripple.program.uniforms;
      u.uCenter.value = [f.ripple.x, f.ripple.y + f.rippleTop];
      u.uHalf.value = [f.ripple.r * 6, f.ripple.r * 1.7];
      u.uRipple.value = f.ripple.progress;
      ripple.draw();
    }
    if (seen) drawGlow(x, y, r * 3.2, r * 3.2, 0.62 * f.glow);

    const swing = arcs[f.arc];
    if (swing && f.swing > 0 && f.swingFade < 1) {
      const u = swingProgram.uniforms;
      u.uCenter.value = [f.contact.x, f.contact.y + top];
      u.uHead.value = f.swing;
      u.uFade.value = f.swingFade;
      swing.draw();
    }

    drawTrail(f.trail, f.time, f.trailSeconds, f.ballTop);

    if (f.dust > 0 && f.dust < 1) {
      const u = dust.program.uniforms;
      u.uCenter.value = [f.contact.x, f.contact.y + top];
      u.uReach.value = Math.max(f.width * 0.21, 150);
      u.uDust.value = f.dust;
      dust.draw();
    }

    if (seen) {
      const u = ball.program.uniforms;
      u.uCenter.value = [x, y + r * f.press * 0.08];
      u.uHalf.value = [r * (1 + f.press * 0.06), r * (1 - f.press * 0.1)];
      u.uTurn.value = f.turn;
      u.uGlow.value = f.glow;
      ball.draw();
    }

    const burst = Math.max(f.width * 0.27, 230);
    drawGlow(f.contact.x, f.contact.y + top, burst, burst, 1.15 * f.flash, 1.5);
  }

  return {
    kind: "gl",
    resize(w: number, h: number, contact: Point, tallest: number) {
      width = w;
      height = tallest;
      stageHeight = h;
      applySize();
      shapeArc("drive", contact);
    },
    setSix: (contact) => shapeArc("six", contact),
    setFront: (front) => canvas.classList.toggle("ball-canvas-front", front),
    setLevel(next: number) {
      level = next;
      applySize();
    },
    draw,
    warm() {
      const middle = { x: width / 2, y: height / 2 };
      const still = { ...middle, r: 40, time: 0 };
      draw({
        width, height, stageTop: 0, ballTop: 0, pinkFrom: middle.y, time: 0,
        ball: still, turn: new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]), spin: 0, press: 0, glow: 1,
        floor: { y: middle.y, radius: 40, strength: 1 },
        trail: [still, { ...still, x: middle.x + 9 }], trailSeconds: 1,
        contact: middle, arc: "drive", ripple: { ...still, progress: 0.5 }, rippleTop: 0, swing: 0.5, swingFade: 0, flash: 1, dust: 0.5,
      });
      gl.finish();
    },
    destroy() {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.remove();
      square.remove();
      trailShape.remove();
      dust.geometry.remove();
      shapeArc("drive", null);
      shapeArc("six", null);
      compiled.forEach((made) => made.remove());
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
