import {
  createDrag,
  createLoop,
  observeVisibility,
  prefersReducedMotion,
  wrap,
} from "./utils.js";
import { openLightbox } from "./lightbox.js";

const TILE_W = 340; // passo horizontal entre tiles (px)
const TILE_H = 440; // passo vertical entre tiles (px)
const COLS = 11;
const ROWS = 3;
const ROW_SHIFT = 4; // desloca as fotos de cada linha para variar o que aparece
const DRIFT = 0.35; // velocidade da deriva automática
const DEPTH = 160;
const TILT_Y = 28;
const TILT_X = 14;

/**
 * Campo infinito: tiles se repetem em todas as direções e inclinam nas bordas.
 * A lista `.field__source` (HTML) continua no DOM para leitores de tela.
 */
export function initField(root) {
  const source = root.querySelector(".field__source");
  const items = [...(source?.children ?? [])];
  if (!items.length) return;

  const mobile = matchMedia("(width < 48rem)");
  const offset = { x: 0, y: 0 };
  const velocity = { x: -DRIFT, y: 0 };

  const tiles = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const item = items[(col + row * ROW_SHIFT) % items.length];
      tiles.push({ col, row, item, node: createTile(item) });
    }
  }
  root.append(...tiles.map((tile) => tile.node));
  root.dataset.ready = "";

  const drag = createDrag(root, {
    onMove: (dx, dy) => {
      offset.x += dx;
      offset.y += dy;
      velocity.x = dx;
      velocity.y = dy;
    },
  });

  root.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return; // deixa o scroll vertical da página
      event.preventDefault();
      offset.x -= event.deltaX;
    },
    { passive: false },
  );

  root.addEventListener("click", (event) => {
    const node = event.target.closest(".field__tile");
    if (!node || drag.moved > 6) return;
    const { item } = tiles.find((tile) => tile.node === node);
    const img = item.querySelector("img");
    openLightbox({
      src: img.currentSrc || img.src,
      alt: img.alt,
      title: item.dataset.title,
      text: item.dataset.text,
    });
  });

  const loop = createLoop(() => {
    const scale = mobile.matches ? 0.68 : 1;
    const stepX = TILE_W * scale;
    const stepY = TILE_H * scale;
    const gridW = COLS * stepX;
    const gridH = ROWS * stepY;
    const halfW = root.clientWidth / 2;
    const halfH = root.clientHeight / 2;

    if (!drag.active) {
      offset.x += velocity.x;
      offset.y += velocity.y;
      velocity.y *= 0.94;
      velocity.x += ((prefersReducedMotion ? 0 : -DRIFT) - velocity.x) * 0.04;
    }

    for (const { col, row, node } of tiles) {
      const x = wrap(col * stepX + offset.x + gridW / 2, gridW) - gridW / 2;
      const y = wrap(row * stepY + offset.y + gridH / 2, gridH) - gridH / 2;
      const nx = x / halfW;
      const ny = y / halfH;
      const z = -Math.min(Math.abs(nx), 1.6) * DEPTH;
      node.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${-nx * TILT_Y}deg) rotateX(${ny * TILT_X}deg) scale(${scale})`;
    }
  });
  observeVisibility(root, (visible) => (visible ? loop.start() : loop.stop()));
}

function createTile(item) {
  const figure = document.createElement("figure");
  figure.className = "field__tile";
  figure.setAttribute("aria-hidden", "true"); // a versão acessível é a lista original

  const img = item.querySelector("img").cloneNode();
  img.alt = "";
  const caption = document.createElement("figcaption");
  const label = document.createElement("small");
  label.textContent = item.dataset.title;
  caption.append(label, item.dataset.text);

  figure.append(img, caption);
  return figure;
}
