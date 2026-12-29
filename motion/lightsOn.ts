/**
 * The floodlights come on once per session, on the first visit to the top of
 * the page. The animation is CSS (see .hero in globals.css); this script only
 * decides whether it runs, so it must start before the first paint.
 * Any key, tap or scroll finishes it at once.
 */
export const lightsOnScript = `(() => {
  const root = document.documentElement;
  try {
    if (location.hash || scrollY > 0 || sessionStorage.getItem("lights")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem("lights", "on");
  } catch { return; }
  root.dataset.lights = "coming";
  const events = ["keydown", "pointerdown", "wheel", "touchstart", "scroll"];
  const done = () => {
    delete root.dataset.lights;
    events.forEach((name) => removeEventListener(name, done));
    clearTimeout(timer);
  };
  const timer = setTimeout(done, 1600);
  events.forEach((name) => addEventListener(name, done, { passive: true }));
})()`;

/** Resolves when the lights are on, so the 3D ball does not appear before them. */
export function lightsOn(): Promise<void> {
  const root = document.documentElement;
  if (!root.dataset.lights) return Promise.resolve();
  return new Promise((resolve) => {
    const watch = new MutationObserver(() => {
      if (root.dataset.lights) return;
      watch.disconnect();
      resolve();
    });
    watch.observe(root, { attributeFilter: ["data-lights"] });
  });
}
