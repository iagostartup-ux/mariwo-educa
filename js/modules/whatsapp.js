import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "../config.js";

/** Aponta todos os botões [data-whatsapp] para a conversa no WhatsApp. */
export function initWhatsApp() {
  const digits = WHATSAPP_NUMBER.replace(/\D/g, "");
  const href = `https://wa.me/${digits}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  for (const link of document.querySelectorAll("[data-whatsapp]")) {
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
}
