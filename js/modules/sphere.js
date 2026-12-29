import {
  clamp,
  createDrag,
  createLoop,
  observeVisibility,
  prefersReducedMotion,
} from "./utils.js";

const TILE_COUNT = 51;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // distribui os tiles de forma uniforme
const BASE_SPEED = prefersReducedMotion ? 0 : 0.0035;
const HOVER_SPEED = 0.024; // giro acelerado ao passar o mouse no botão
const DRAG_SENSITIVITY = 0.006;
const MAX_PITCH = 1.2;

/**
 * Esfera de fotos: gira sozinha, acelera no hover do botão, gira ao arrastar
 * e traz o tile clicado para a frente.
 */
export function initSphere(stage) {
  const sphere = stage.querySelector(".sphere");
  const button = stage.querySelector("[data-glow]");
  const sources = [...document.querySelectorAll("img[data-thumb]")].map(
    (img) => img.dataset.thumb,
  );
  if (!sphere || !sources.length) return;

  const tiles = Array.from({ length: TILE_COUNT }, (_, index) => {
    const y = 1 - (2 * (index + 0.5)) / TILE_COUNT;
    const ring = Math.sqrt(1 - y * y);
    const phi = index * GOLDEN_ANGLE;
    const azimuth = Math.atan2(Math.cos(phi) * ring, Math.sin(phi) * ring);
    const elevation = Math.asin(y);

    const node = document.createElement("div");
    node.className = "sphere__tile";
    node.style.setProperty("--az", `${azimuth}rad`);
    node.style.setProperty("--el", `${elevation}rad`);
    const img = new Image();
    img.src = sources[index % sources.length];
    img.alt = "";
    img.loading = "lazy";
    node.append(img);
    return { node, azimuth, elevation };
  });
  sphere.append(...tiles.map((tile) => tile.node));

  let yaw = 0;
  let pitch = -0.15;
  let speed = BASE_SPEED;
  let hovering = false;
  let focused = null;
  let scale = 1;

  const updateScale = () => {
    scale = Math.min(1, innerWidth / (innerWidth < 760 ? 800 : 820));
  };
  addEventListener("resize", updateScale);
  updateScale();

  button?.addEventListener("pointerenter", () => {
    hovering = true;
  });
  button?.addEventListener("pointerleave", () => {
    hovering = false;
  });

  const drag = createDrag(stage, {
    ignore: "a",
    onMove: (dx, dy) => {
      yaw += dx * DRAG_SENSITIVITY;
      pitch = clamp(pitch - dy * DRAG_SENSITIVITY, -MAX_PITCH, MAX_PITCH);
    },
  });

  const release = () => {
    focused?.node.classList.remove("is-focused");
    focused = null;
  };
  stage.addEventListener("click", (event) => {
    if (event.target.closest("a") || drag.moved > 6) return;
    const next = tiles.find(
      (tile) => tile.node === event.target.closest(".sphere__tile"),
    );
    const same = next === focused;
    release();
    if (next && !same) {
      focused = next;
      next.node.classList.add("is-focused");
    }
  });

  const loop = createLoop(() => {
    if (focused) {
      // gira pelo caminho mais curto até o tile ficar de frente
      const target = -focused.azimuth;
      yaw +=
        (target +
          Math.round((yaw - target) / (2 * Math.PI)) * 2 * Math.PI -
          yaw) *
        0.08;
      pitch += (-focused.elevation - pitch) * 0.08;
    } else if (!drag.active) {
      speed += ((hovering ? HOVER_SPEED : BASE_SPEED) - speed) * 0.05;
      yaw += speed;
    }
    sphere.style.transform = `scale(${scale}) rotateX(${pitch}rad) rotateY(${yaw}rad)`;
  });
  observeVisibility(stage, (visible) => (visible ? loop.start() : loop.stop()));
}
