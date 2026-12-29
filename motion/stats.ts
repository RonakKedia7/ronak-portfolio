import type { Quality } from "./quality";

/** Small readout for testing on real devices. Add ?stats to the address. */
export function createStats() {
  if (!new URLSearchParams(window.location.search).has("stats")) return null;
  const box = document.createElement("output");
  box.style.cssText =
    "position:fixed;left:8px;bottom:8px;z-index:30;padding:6px 10px;background:#14161e;color:#f3f4ee;font:12px/1.5 ui-monospace,monospace;pointer-events:none";
  document.body.append(box);
  let last = 0;
  return {
    show(kind: string, q: Quality, now: number) {
      if (now - last < 0.2) return;
      last = now;
      const rate = q.average ? Math.round(1000 / q.average) : "–";
      box.textContent = `${kind} · ${rate} fps · slowest ${Math.round(q.slowest)} ms · level ${q.level}`;
    },
    remove: () => box.remove(),
  };
}
