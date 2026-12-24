/**
 * Reglas del pedido sin dependencias de React: se pueden probar con
 * `npm test`. Por eso importan con rutas relativas y extensión `.ts`.
 */
import { colores, type ColorId } from "../data/productos.ts";
import { formatearPrecio } from "./precio.ts";

export type LineaCarrito = {
  /** Mismo producto, color y personalización = misma línea. */
  id: string;
  slug: string;
  nombre: string;
  precio: number;
  color: ColorId;
  cantidad: number;
  diasTejido: number;
  /** Mensaje para la tarjeta escrita a mano. */
  tarjeta?: string;
  /** Pedido especial: combinación de colores, tamaño, etc. */
  nota?: string;
};

export const MAXIMO_POR_LINEA = 30;

export type FormaEntrega = "delivery" | "recojo" | "provincia";

export const formasEntrega: Record<FormaEntrega, string> = {
  delivery: "Delivery en Lima",
  recojo: "Recojo en Surquillo",
  provincia: "Envío a provincia",
};

export type DatosEntrega = {
  nombre: string;
  entrega: FormaEntrega;
  /** Distrito en Lima o ciudad en provincia. */
  lugar: string;
  /** "AAAA-MM-DD" o vacío si no hay apuro. */
  fecha: string;
  comentario: string;
};

export function idLinea(
  slug: string,
  color: ColorId,
  tarjeta = "",
  nota = "",
): string {
  return [slug, color, tarjeta.trim(), nota.trim()].join("|");
}

export function totales(lineas: LineaCarrito[]) {
  return {
    unidades: lineas.reduce((n, linea) => n + linea.cantidad, 0),
    subtotal: lineas.reduce((suma, l) => suma + l.precio * l.cantidad, 0),
  };
}

/**
 * Días hábiles para tejer todo el pedido: el producto que más tarda, más un
 * día por cada 5 unidades adicionales, porque se teje una flor a la vez.
 */
export function diasDeTejido(lineas: LineaCarrito[]): number {
  if (lineas.length === 0) return 0;
  const mayor = Math.max(...lineas.map((linea) => linea.diasTejido));
  const { unidades } = totales(lineas);
  return mayor + Math.floor((unidades - 1) / 5);
}

/** Suma días hábiles (lunes a viernes) a una fecha "AAAA-MM-DD". */
export function sumarDiasHabiles(desde: string, dias: number): string {
  const fecha = new Date(`${desde}T12:00:00Z`);
  let restantes = dias;
  while (restantes > 0) {
    fecha.setUTCDate(fecha.getUTCDate() + 1);
    const dia = fecha.getUTCDay();
    if (dia !== 0 && dia !== 6) restantes--;
  }
  return fecha.toISOString().slice(0, 10);
}

/** "2027-01-15" → "viernes, 15 de enero" */
export function formatearFecha(fecha: string): string {
  return new Intl.DateTimeFormat("es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(`${fecha}T12:00:00Z`));
}

/** El texto que se envía por WhatsApp con todo el pedido. */
export function mensajePedido(
  tienda: string,
  lineas: LineaCarrito[],
  datos: DatosEntrega,
): string {
  const { subtotal } = totales(lineas);

  const productos = lineas.flatMap((linea, indice) => {
    const color = colores[linea.color].nombre.toLowerCase();
    const filas = [
      `${indice + 1}. ${linea.cantidad} × ${linea.nombre} (${color}): ${formatearPrecio(linea.precio * linea.cantidad)}`,
    ];
    if (linea.tarjeta) filas.push(`   Tarjeta: «${linea.tarjeta}»`);
    if (linea.nota) filas.push(`   Personalización: ${linea.nota}`);
    return filas;
  });

  const entrega = datos.lugar.trim()
    ? `${formasEntrega[datos.entrega]}, ${datos.lugar.trim()}`
    : formasEntrega[datos.entrega];

  const partes = [
    `Hola, ${tienda}. Quiero hacer este pedido:`,
    "",
    ...productos,
    "",
    `Total de productos: ${formatearPrecio(subtotal)}`,
    datos.entrega === "recojo"
      ? "Recojo sin costo."
      : "El envío se confirma según el lugar.",
    "",
    `Nombre: ${datos.nombre.trim()}`,
    `Entrega: ${entrega}`,
    `Lo necesito para: ${datos.fecha ? formatearFecha(datos.fecha) : "sin apuro"}`,
  ];
  if (datos.comentario.trim()) {
    partes.push(`Comentario: ${datos.comentario.trim()}`);
  }
  return partes.join("\n");
}
