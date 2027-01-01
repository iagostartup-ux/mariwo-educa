import { initCountUp } from "./modules/countup.js";
import { initLogoSphere } from "./modules/logosphere.js";
import { initHScroll } from "./modules/hscroll.js";
/**
 * Ponto de entrada. Cada módulo recebe o elemento que controla,
 * marcado no HTML com um atributo data-*.
 */
import { initBento } from "./modules/bento.js";
import { initFaqPreview } from "./modules/faqpreview.js";
import { initField } from "./modules/field.js";
import { initGlow } from "./modules/glow.js";
import { initLeaders } from "./modules/leaders.js";
import { initLightbox } from "./modules/lightbox.js";
import { initMarquee } from "./modules/marquee.js";
import { initScene } from "./modules/scene.js";
import { initSphere } from "./modules/sphere.js";
import { initWhatsApp } from "./modules/whatsapp.js";

const mount = (selector, init) =>
  document.querySelectorAll(selector).forEach(init);

initWhatsApp();
initLightbox();
mount("[data-scene]", initScene);
mount("[data-leaders]", initLeaders);
mount("[data-field]", initField);
mount("[data-hscroll]", initHScroll);
mount("[data-bento]", initBento);
mount("[data-marquee]", initMarquee);
mount("[data-glow]", initGlow);
mount("[data-sphere]", initSphere);
mount("[data-faq]", initFaqPreview);
mount("[data-logosphere]", initLogoSphere);
mount("[data-countup]", initCountUp);
