/** Mostra uma foto que acompanha o cursor sobre cada pergunta. */
export function initFaqPreview(root) {
  if (!matchMedia("(hover: hover)").matches) return;
  const img = document.createElement("img");
  img.className = "faq__preview";
  img.alt = "";
  root.append(img);
  for (const item of root.querySelectorAll("summary")) {
    item.addEventListener("pointermove", (e) => {
      img.src = item.parentElement.querySelector(".faq__photo").src;
      img.style.translate = `${Math.min(e.clientX + 24, innerWidth - 260)}px ${e.clientY - 90}px`;
      img.classList.add("is-on");
    });
    item.addEventListener("pointerleave", () => img.classList.remove("is-on"));
  }
}
