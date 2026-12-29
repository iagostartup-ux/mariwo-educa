import { createDrag } from "./utils.js";
import { openLightbox } from "./lightbox.js";

/** Mosaico: arrastar com o mouse rola na horizontal; clique abre a imagem. */
export function initBento(list) {
  const drag = createDrag(list, {
    mouseOnly: true, // no toque, a rolagem nativa já funciona
    onMove: (dx) => {
      list.scrollLeft -= dx;
    },
  });

  list.addEventListener("click", (event) => {
    const item = event.target.closest(".bento__item");
    if (!item || drag.moved > 6) return;
    const img = item.querySelector("img");
    openLightbox({
      src: img.currentSrc || img.src,
      alt: img.alt,
      title: item.dataset.title,
      text: item.dataset.text,
    });
  });
}
