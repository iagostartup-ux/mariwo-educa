/** Brilho que segue o cursor dentro do botão [data-glow]. */
export function initGlow(button) {
  button.addEventListener("pointermove", (event) => {
    const box = button.getBoundingClientRect();
    button.style.setProperty("--x", `${event.clientX - box.left}px`);
    button.style.setProperty("--y", `${event.clientY - box.top}px`);
  });
}
