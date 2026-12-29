let dialog;
let image;
let title;
let text;

/** Prepara o <dialog> que mostra imagens ampliadas. */
export function initLightbox() {
  dialog = document.querySelector(".lightbox");
  if (!dialog) return;
  image = dialog.querySelector(".lightbox__image");
  title = dialog.querySelector("strong");
  text = dialog.querySelector("span");
  // Clicar em qualquer ponto fecha; Esc já é nativo do <dialog>.
  dialog.addEventListener("click", () => dialog.close());
}

/** @param {{ src: string, alt?: string, title?: string, text?: string }} data */
export function openLightbox(data) {
  if (!dialog) return;
  image.src = data.src;
  image.alt = data.alt ?? "";
  title.textContent = data.title ?? "";
  text.textContent = data.text ?? "";
  dialog.showModal();
}
