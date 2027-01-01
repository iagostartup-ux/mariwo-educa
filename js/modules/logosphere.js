/** Esfera de logos que gira sozinha e leva uma marca de cada vez ao centro. */
export function initLogoSphere(root) {
  const cards = [...root.querySelectorAll("li")];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pts = cards.map((_, i) => {
    const y = (1 - ((i + 0.5) / cards.length) * 2) * 0.92;
    return { y, r: Math.sqrt(1 - y * y), a: i * 2.39996 };
  });
  let yaw = -pts[0].a, pitch = Math.asin(pts[0].y);
  let active = 0, since = 0, drag = null;

  function draw() {
    const w = root.clientWidth, card = cards[0].offsetWidth;
    const rx = (w - card) / 2, ry = (root.clientHeight - cards[0].offsetHeight * 1.5) / 2;
    pts.forEach((p, i) => {
      const x = Math.sin(p.a + yaw) * p.r, z0 = Math.cos(p.a + yaw) * p.r;
      const y = p.y * Math.cos(pitch) - z0 * Math.sin(pitch);
      const z = p.y * Math.sin(pitch) + z0 * Math.cos(pitch);
      const depth = (z + 1) / 2;
      // o destaque cresce quando a marca chega ao centro
      const focus = Math.max(0, (z - 0.93) / 0.07);
      // afasta as marcas vizinhas do centro para não ficarem escondidas
      const spread = 1 + 0.25 * Math.max(0, z) * (1 - focus);
      const px = Math.max(-rx, Math.min(rx, x * rx * spread));
      const py = Math.max(-ry, Math.min(ry, y * ry * spread));
      cards[i].style.transform = `translate(-50%, -50%) translate(${px}px, ${py}px) scale(${0.5 + depth * 0.4 + focus * 0.6})`;
      cards[i].style.opacity = 0.3 + depth * 0.7;
      cards[i].style.zIndex = Math.round(depth * 100);
    });
  }
  function tick(now) {
    if (!drag && !still) {
      if (now - since > 2200) { active = (active + 1) % cards.length; since = now; }
      const p = pts[active];
      // menor caminho até a próxima marca
      const turn = Math.atan2(Math.sin(-p.a - yaw), Math.cos(-p.a - yaw));
      yaw += turn * 0.06;
      pitch += (Math.asin(p.y) - pitch) * 0.06;
    }
    draw();
    requestAnimationFrame(tick);
  }
  root.addEventListener("pointerdown", (e) => { drag = { x: e.clientX }; root.setPointerCapture(e.pointerId); });
  root.addEventListener("pointermove", (e) => {
    if (!drag) return;
    yaw += (e.clientX - drag.x) * 0.005;
    drag.x = e.clientX;
  });
  for (const t of ["pointerup", "pointercancel"]) root.addEventListener(t, () => { drag = null; since = performance.now(); });
  requestAnimationFrame(tick);
}
