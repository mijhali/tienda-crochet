/**
 * Filtros del catálogo. Viven en la dirección
 * (`/catalogo?categoria=flores&tipo=ramos`)
 * para que se puedan compartir y el botón «atrás» funcione.
 */
import {
  categoriaPorId,
  colores,
  type ColorId,
  type Producto,
} from "../data/productos.ts";

export const rangosPrecio = [
  { id: "hasta-30", nombre: "Hasta S/ 30", min: 0, max: 30 },
  { id: "30-a-100", nombre: "S/ 30 a S/ 100", min: 30, max: 100 },
  { id: "mas-de-100", nombre: "Más de S/ 100", min: 100, max: Infinity },
] as const;

export type RangoId = (typeof rangosPrecio)[number]["id"];

export const ordenes = [
  { id: "destacados", nombre: "Destacados" },
  { id: "menor-precio", nombre: "Menor precio" },
  { id: "mayor-precio", nombre: "Mayor precio" },
] as const;

export type OrdenId = (typeof ordenes)[number]["id"];

export type Filtros = {
  categoria?: string;
  /** Solo vale junto con su categoría. */
  tipo?: string;
  color?: ColorId;
  precio?: RangoId;
  orden: OrdenId;
};

type Parametros = { get: (nombre: string) => string | null };

/** Lee los filtros de la dirección; ignora valores que no existen. */
export function leerFiltros(parametros: Parametros): Filtros {
  const categoria = categoriaPorId(parametros.get("categoria") ?? "");
  const tipo = parametros.get("tipo");
  const color = parametros.get("color");
  const precio = parametros.get("precio");
  const orden = parametros.get("orden");
  return {
    ...(categoria && { categoria: categoria.id }),
    ...(categoria?.tipos?.some((t) => t.id === tipo) && {
      tipo: tipo as string,
    }),
    ...(color && color in colores && { color: color as ColorId }),
    ...(rangosPrecio.some((r) => r.id === precio) && {
      precio: precio as RangoId,
    }),
    orden: ordenes.some((o) => o.id === orden)
      ? (orden as OrdenId)
      : "destacados",
  };
}

/** Dirección del catálogo con un filtro cambiado (`undefined` lo quita). */
export function urlCatalogo(
  filtros: Filtros,
  cambio: Partial<Filtros> = {},
): string {
  const nuevos = { ...filtros, ...cambio };
  // Al cambiar de categoría, el tipo de la anterior ya no aplica.
  if ("categoria" in cambio && !("tipo" in cambio)) delete nuevos.tipo;
  const parametros = new URLSearchParams();
  if (nuevos.categoria) parametros.set("categoria", nuevos.categoria);
  if (nuevos.categoria && nuevos.tipo) parametros.set("tipo", nuevos.tipo);
  if (nuevos.color) parametros.set("color", nuevos.color);
  if (nuevos.precio) parametros.set("precio", nuevos.precio);
  if (nuevos.orden !== "destacados") parametros.set("orden", nuevos.orden);
  const texto = parametros.toString();
  return texto ? `/catalogo?${texto}` : "/catalogo";
}

export function filtrar(productos: Producto[], filtros: Filtros): Producto[] {
  const rango = rangosPrecio.find((r) => r.id === filtros.precio);
  const lista = productos.filter(
    (p) =>
      (!filtros.categoria || p.categoria === filtros.categoria) &&
      (!filtros.tipo || p.tipo === filtros.tipo) &&
      (!filtros.color || p.colores.includes(filtros.color)) &&
      // El límite inferior no se incluye: S/ 30 está solo en «Hasta S/ 30».
      (!rango ||
        ((rango.min === 0 || p.precio > rango.min) && p.precio <= rango.max)),
  );
  // `sort` es estable: en empates se respeta el orden del catálogo.
  switch (filtros.orden) {
    case "menor-precio":
      return lista.sort((a, b) => a.precio - b.precio);
    case "mayor-precio":
      return lista.sort((a, b) => b.precio - a.precio);
    default:
      return lista.sort(
        (a, b) => Number(Boolean(b.destacado)) - Number(Boolean(a.destacado)),
      );
  }
}
