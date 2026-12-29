/** Screen height with a phone browser's toolbars hidden (lvh) or showing (svh). */
export function screenHeight(unit: "lvh" | "svh") {
  const probe = document.createElement("div");
  probe.style.cssText = `position:fixed;top:0;width:0;height:100${unit};visibility:hidden`;
  document.body.append(probe);
  const { offsetHeight } = probe;
  probe.remove();
  return offsetHeight || window.innerHeight;
}
