/** Utilitários compartilhados pelos módulos. */

export const prefersReducedMotion = matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

/** Mantém `value` no intervalo [0, size). Funciona com negativos. */
export const wrap = (value, size) => ((value % size) + size) % size;

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

/** Chama `callback(isVisible)` quando o elemento entra ou sai da tela. */
export function observeVisibility(element, callback) {
  const observer = new IntersectionObserver(([entry]) =>
    callback(entry.isIntersecting),
  );
  observer.observe(element);
  return observer;
}

/** Loop de animação que pode ser pausado (ex.: quando o elemento sai da tela). */
export function createLoop(frame) {
  let id = 0;
  let running = false;
  const tick = (time) => {
    frame(time);
    id = requestAnimationFrame(tick);
  };
  return {
    start() {
      if (running) return;
      running = true;
      id = requestAnimationFrame(tick);
    },
    stop() {
      running = false;
      cancelAnimationFrame(id);
    },
  };
}

/**
 * Arrastar com Pointer Events (mouse, toque e caneta).
 * Retorna um objeto com `moved` (distância acumulada) e `active`,
 * útil para diferenciar clique de arrasto.
 * @param {HTMLElement} element
 * @param {{ onMove: (dx: number, dy: number) => void, onEnd?: () => void, mouseOnly?: boolean, ignore?: string }} options
 */
export function createDrag(
  element,
  { onMove, onEnd, mouseOnly = false, ignore = "" },
) {
  const state = { moved: 0, active: false };
  const DRAG_THRESHOLD = 4; // px; abaixo disso ainda é um clique
  let last = null;
  let pointerId = null;
  let captured = false;

  element.addEventListener("pointerdown", (event) => {
    if (event.button > 0) return;
    if (mouseOnly && event.pointerType !== "mouse") return;
    if (ignore && event.target.closest(ignore)) return;
    last = { x: event.clientX, y: event.clientY };
    pointerId = event.pointerId;
    state.moved = 0;
    state.active = true;
  });

  element.addEventListener("pointermove", (event) => {
    if (!last) return;
    const dx = event.clientX - last.x;
    const dy = event.clientY - last.y;
    last = { x: event.clientX, y: event.clientY };
    state.moved += Math.abs(dx) + Math.abs(dy);
    // Só captura o ponteiro quando vira arrasto; capturar no pointerdown
    // faria o "click" ser disparado no container em vez do item clicado.
    if (!captured && state.moved > DRAG_THRESHOLD) {
      element.setPointerCapture(pointerId);
      captured = true;
    }
    onMove(dx, dy);
  });

  const end = () => {
    last = null;
    captured = false;
    state.active = false;
    onEnd?.();
  };
  element.addEventListener("pointerup", end);
  element.addEventListener("pointercancel", end);

  return state;
}
