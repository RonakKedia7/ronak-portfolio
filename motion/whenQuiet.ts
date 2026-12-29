/**
 * Runs once the page has loaded and the browser has nothing urgent to do.
 * Asking for the graphics chip while the browser is still starting can hold up
 * the whole page; a moment later it takes almost no time.
 */
export function whenQuiet(run: () => void, signal: AbortSignal) {
  const idle = () => {
    if (signal.aborted) return;
    if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 1500 });
    else window.setTimeout(run, 200);
  };
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true, signal });
}
