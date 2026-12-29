/** Whether one page is still turning into another. */
const changingPage = () =>
  document.getAnimations().filter(({ effect }) => effect instanceof KeyframeEffect && effect.pseudoElement?.startsWith("::view-transition"));

/**
 * Runs once the page has loaded, any change of page has finished moving, and
 * the browser has nothing urgent to do. Asking for the graphics chip while the
 * browser is busy can hold up the whole page; a moment later it takes almost
 * no time.
 */
export function whenQuiet(run: () => void, signal: AbortSignal) {
  const idle = () => {
    if (signal.aborted) return;
    if (window.requestIdleCallback) window.requestIdleCallback(run, { timeout: 1500 });
    else window.setTimeout(run, 200);
  };
  const settled = async () => {
    // The browser needs two frames to start moving things between the pages.
    await new Promise((next) => requestAnimationFrame(() => requestAnimationFrame(next)));
    await Promise.allSettled(changingPage().map(({ finished }) => finished));
    idle();
  };
  if (document.readyState === "complete") void settled();
  else window.addEventListener("load", idle, { once: true, signal });
}
