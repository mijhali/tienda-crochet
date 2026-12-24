/**
 * Datos de la tienda. Para poner los datos reales del negocio,
 * empieza cambiando este archivo.
 */
export const negocio = {
  /** Nombre provisional: «gül» es «rosa» en turco. */
  nombre: "Gül",
  rubro: "Flores tejidas a crochet",
  frase: "Flores tejidas a mano que no se marchitan.",
  descripcion:
    "Ramos, flores sueltas, arreglos y regalos tejidos a crochet, a mano y por encargo en Lima. Elige tus colores y pide por WhatsApp.",

  /**
   * Número con código de país y sin signos, por ejemplo "51" + 9 dígitos.
   * Mientras quede vacío, WhatsApp se abre con el pedido ya escrito y pide
   * elegir el contacto: así se puede probar sin escribirle a nadie.
   */
  whatsapp: "",

  ciudad: "Lima",
  /** Desde dónde se despacha. Solo se muestra el distrito, nunca la dirección. */
  distrito: "Surquillo",

  /**
   * Mientras no haya perfiles, los enlaces van a la portada de cada red.
   * Cuando existan, pon aquí la dirección de cada perfil.
   */
  redes: {
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/",
  },
} as const;
