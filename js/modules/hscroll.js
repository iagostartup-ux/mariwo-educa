/** Galeria que anda para o lado conforme a página rola. */
export function initHScroll(section) {
  const view = section.querySelector(".hs__view");
  const track = section.querySelector(".hs__track");
  const bar = section.querySelector(".hs__bar");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let distance = 0;

  function update() {
    if (still) return;
    const p = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / (distance || 1)));
    track.style.transform = `translateX(${-p * distance}px)`;
    bar.style.transform = `scaleX(${p})`;
  }
  function measure() {
    if (still) return section.classList.add("hs--still");
    distance = Math.max(0, track.scrollWidth - view.clientWidth);
    section.style.height = `${distance + innerHeight}px`;
    update();
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", measure);
  addEventListener("load", measure);
  measure();
}
