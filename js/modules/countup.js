/** Conta de zero até o número quando ele aparece na tela. */
export function initCountUp(el) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const final = el.textContent.trim();
  const target = Number(final.replace(/\D/g, ""));
  const prefix = final.startsWith("+") ? "+" : "";
  new IntersectionObserver(([entry], obs) => {
    if (!entry.isIntersecting) return;
    obs.disconnect();
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / 1600);
      el.textContent = p < 1 ? prefix + Math.round(target * (1 - (1 - p) ** 3)).toLocaleString("pt-BR") : final;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, { threshold: 0.5 }).observe(el);
}
