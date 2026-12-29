/** Slower than about 40 frames a second counts as struggling. */
const SLOW_MS = 25;
const SAMPLE = 45;

export type Quality = {
  /** 0 full, 1 no dust, 2 short trail and lower sharpness, 3 drawn ball. */
  level: number;
  frames: number;
  average: number;
  slowest: number;
};

/** Watches frame times while something is moving and steps the effects down if needed. */
export function createQuality(onDrop: (level: number) => void) {
  const state: Quality = { level: 0, frames: 0, average: 0, slowest: 0 };
  let recent: number[] = [];
  return {
    state,
    /** Call when movement starts, so the pause before it is not counted. */
    restart() {
      recent = [];
      state.slowest = 0;
    },
    sample(ms: number) {
      // Longer gaps mean the tab was in the background, not that it was slow.
      if (ms > 250) return;
      recent.push(ms);
      state.frames++;
      state.slowest = Math.max(state.slowest, ms);
      if (recent.length < SAMPLE) return;
      state.average = recent.reduce((sum, value) => sum + value, 0) / recent.length;
      const middle = [...recent].sort((a, b) => a - b)[SAMPLE >> 1];
      recent = [];
      if (middle > SLOW_MS && state.level < 3) onDrop(++state.level);
    },
  };
}
