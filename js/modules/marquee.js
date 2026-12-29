/** Faixas infinitas: duplica os itens para o laço e desacelera ao passar o mouse. */
export function initMarquee(root) {
  for (const track of root.querySelectorAll(".marquee__track")) {
    for (const item of [...track.children]) {
      const copy = item.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.append(copy);
    }
  }

  const setSpeed = (rate) =>
    root.getAnimations({ subtree: true }).forEach((animation) => {
      animation.playbackRate = rate;
    });
  root.addEventListener("pointerenter", () => setSpeed(0.25));
  root.addEventListener("pointerleave", () => setSpeed(1));
}
