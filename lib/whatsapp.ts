import { negocio } from "../data/negocio.ts";

export const MENSAJE_CONSULTA = `Hola, ${negocio.nombre}. Quiero hacer una consulta sobre sus tejidos a crochet.`;

/** Enlace que abre WhatsApp con el mensaje ya escrito. */
export function enlaceWhatsApp(mensaje: string = MENSAJE_CONSULTA) {
  return `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
