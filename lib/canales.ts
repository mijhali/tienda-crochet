import { negocio } from "../data/negocio.ts";

/** Usuarios o número de cada canal de mensajes. Vacío ("") = apagado. */
export type ConfigCanales = {
  instagram: string;
  whatsapp: string;
  facebook: string;
};

export type IdCanal = keyof ConfigCanales;

export type Canal = {
  id: IdCanal;
  nombre: string;
  /** Perfil público: va en la cabecera, el pie y la ficha para Google. */
  perfil: string;
  /** Abre el chat. Solo WhatsApp recibe el mensaje ya escrito. */
  chat: (mensaje?: string) => string;
  /** El chat no recibe el texto: hay que copiarlo para que lo peguen. */
  copiarMensaje: boolean;
};

export const MENSAJE_CONSULTA = `Hola, ${negocio.nombre}. Quiero hacer una consulta sobre sus tejidos a crochet.`;

const sinArroba = (usuario: string) => usuario.trim().replace(/^@/, "");

const CREAR: Record<IdCanal, (valor: string) => Canal> = {
  instagram: (usuario) => ({
    id: "instagram",
    nombre: "Instagram",
    perfil: `https://www.instagram.com/${usuario}`,
    chat: () => `https://ig.me/m/${usuario}`,
    copiarMensaje: true,
  }),
  whatsapp: (numero) => ({
    id: "whatsapp",
    nombre: "WhatsApp",
    perfil: `https://wa.me/${numero}`,
    chat: (mensaje = MENSAJE_CONSULTA) =>
      `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`,
    copiarMensaje: false,
  }),
  facebook: (usuario) => ({
    id: "facebook",
    nombre: "Facebook",
    perfil: `https://www.facebook.com/${usuario}`,
    chat: () => `https://m.me/${usuario}`,
    copiarMensaje: true,
  }),
};

/**
 * Canales encendidos, en el orden en que están escritos en la
 * configuración. El primero es el principal: su botón va destacado.
 */
export function canalesDe(config: ConfigCanales): Canal[] {
  return (Object.entries(config) as [IdCanal, string][]).flatMap(
    ([id, valor]) => {
      const limpio =
        id === "whatsapp" ? valor.replace(/\D/g, "") : sinArroba(valor);
      return limpio ? [CREAR[id](limpio)] : [];
    },
  );
}

export const canales = canalesDe(negocio.canales);

if (canales.length === 0) {
  throw new Error(
    "Configura al menos un canal de mensajes en data/negocio.ts (canales).",
  );
}

export const canalPrincipal = canales[0];
