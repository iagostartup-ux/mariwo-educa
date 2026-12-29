/**
 * A cena do hero é desenhada em 1200 x 560 px e escalada para caber na tela.
 * Em telas estreitas usa uma largura de referência menor para o retrato ficar maior.
 */
export function initScene(container) {
  const update = () => {
    const width = container.clientWidth;
    const reference = width < 760 ? 920 : 1280;
    container.style.setProperty(
      "--scale",
      Math.min(1, width / reference).toFixed(3),
    );
  };
  new ResizeObserver(update).observe(container);
  update();
}
