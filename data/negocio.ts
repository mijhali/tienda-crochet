/**
 * Datos de la tienda. Para poner los datos reales del negocio,
 * empieza cambiando este archivo.
 */
import type { FormaEntrega } from "../lib/pedido.ts";

export const negocio = {
  /** «Alev» es «llama» y «gül» es «rosa» en turco: «rosa de fuego». */
  nombre: "Alev Gül",
  rubro: "Tejidos a crochet",
  frase: "Tejidos a crochet hechos a mano, punto por punto.",
  descripcion:
    "Flores, ramos y regalos tejidos a crochet a mano en Lima, y muy pronto amigurumis y accesorios. Elige tus colores y pide por WhatsApp.",

  /**
   * Número con código de país y sin signos, por ejemplo "51" + 9 dígitos.
   * Mientras quede vacío, WhatsApp se abre con el pedido ya escrito y pide
   * elegir el contacto: así se puede probar sin escribirle a nadie.
   */
  whatsapp: "",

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
    "Precios referenciales: te confirmamos el precio final por WhatsApp antes de tejer.",

  /**
   * Mientras no haya perfiles, los enlaces van a la portada de cada red.
   * Cuando existan, pon aquí la dirección de cada perfil.
   */
  redes: {
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/",
  },
};
