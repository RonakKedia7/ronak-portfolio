/**
 * Moves the round light over the name. The light is a mask that travels and
 * grows, and the white letters inside it are moved back by the same amount, so
 * they stand still. Nothing is redrawn: letters that were redrawn on every
 * frame could go missing for a moment on some screens.
 */
export function createNameLight(name: HTMLElement) {
  const lights = [...name.querySelectorAll<HTMLElement>(".name-light")].map((light) => ({
    light,
    letters: light.querySelector<HTMLElement>(".name-light-letters")!,
  }));
  let radius = 1;

  return {
    measure() {
      radius = lights[0].light.offsetWidth / 2;
    },
    /** The light's middle, from the top left of the letters, and how far it reaches. */
    move(x: number, y: number, reach: number) {
      const scale = Math.max(reach, 1) / radius;
      const left = x - radius * scale;
      const top = y - radius * scale;
      for (const { light, letters } of lights) {
        light.style.transform = `translate(${left}px, ${top}px) scale(${scale})`;
        letters.style.transform = `scale(${1 / scale}) translate(${-left}px, ${-top}px)`;
      }
    },
  };
}
