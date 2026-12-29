/** Acordeão dos líderes: um painel aberto por vez (mouse, toque e teclado). */
export function initLeaders(root) {
  const panels = [...root.querySelectorAll(".leader")];

  const activate = (active) => {
    for (const panel of panels) {
      const isActive = panel === active;
      panel.classList.toggle("is-active", isActive);
      panel
        .querySelector(".leader__toggle")
        .setAttribute("aria-expanded", String(isActive));
      panel.querySelector(".leader__body").inert = !isActive;
    }
  };

  for (const panel of panels) {
    panel
      .querySelector(".leader__toggle")
      .addEventListener("click", () => activate(panel));
    panel.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse") activate(panel);
    });
  }
  activate(
    panels.find((panel) => panel.classList.contains("is-active")) ?? panels[0],
  );
}
