/**
 * Datos de la tienda. Para poner los datos reales del negocio,
 * empieza cambiando este archivo.
 */
import type { FormaEntrega } from "../lib/pedido.ts";

export const negocio = {
  nombre: "Miinos Crochet",
  rubro: "Tejidos a crochet",
  frase: "Tejidos a crochet hechos a mano, punto por punto.",
  descripcion:
    "Flores, ramos y regalos tejidos a crochet a mano en Lima, y muy pronto amigurumis y accesorios. Elige tus colores y haz tu pedido por mensaje.",

  /**
   * Canales para recibir pedidos y consultas. Vacío ("") = apagado.
   * El primero encendido es el principal; si hay más de uno, el pedido
   * ofrece un botón por canal. Para cambiar el orden, mueve las líneas.
   */
  canales: {
    /** Usuario de Instagram, sin @. */
    instagram: "miinos.crochet",
    /** Número con código de país y sin signos, por ejemplo "51" + 9 dígitos. */
    whatsapp: "",
    /** Usuario de la página de Facebook (el de facebook.com/usuario). */
    facebook: "",
  },

  ciudad: "Lima",

  /**
   * Formas de entrega que se ofrecen en el pedido. Las posibles son
   * "delivery", "recojo" y "provincia". Si hay una sola, no se pregunta.
   */
  entregas: ["delivery"] as FormaEntrega[],

  /**
   * Aviso junto a los precios mientras el catálogo sea de ejemplo.
   * Déjalo vacío ("") cuando los precios sean los definitivos.
   */
  avisoPrecios:
    "Precios referenciales: te confirmamos el precio final por mensaje antes de tejer.",
};
