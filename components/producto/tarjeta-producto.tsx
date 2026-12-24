import Link from "next/link";

import { colores, type ColorId, type Producto } from "@/data/productos";
import { formatearPrecio } from "@/lib/precio";

import { FotoProducto } from "./foto-producto";

export function TarjetaProducto({
  producto,
  color,
  prioridad = false,
}: {
  producto: Producto;
  /** Color con el que se muestra, si el producto lo tiene. */
  color?: ColorId;
  prioridad?: boolean;
}) {
  const tono = color && producto.colores.includes(color) ? color : undefined;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card shadow-xs transition-shadow hover:shadow-md">
      <div className="aspect-square overflow-hidden bg-muted">
        <FotoProducto
          producto={producto}
          color={tono}
          prioridad={prioridad}
          className="transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-4">
        <h3 className="text-lg leading-snug sm:text-xl">
          <Link
            href={`/producto/${producto.slug}${tono ? `?color=${tono}` : ""}`}
            className="after:absolute after:inset-0 focus-visible:outline-none after:focus-visible:rounded-2xl after:focus-visible:ring-3 after:focus-visible:ring-ring/50"
          >
            {producto.nombre}
          </Link>
        </h3>
        <p className="line-clamp-2 hidden text-sm text-muted-foreground sm:block">
          {producto.resumen}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <p className="font-bold tabular-nums">
            {formatearPrecio(producto.precio)}
          </p>
          <ul
            className="flex -space-x-1.5"
            aria-label={`${producto.colores.length} colores disponibles`}
          >
            {producto.colores.slice(0, 4).map((color) => (
              <li
                key={color}
                className="size-4 rounded-full border-2 border-card"
                style={{ backgroundColor: colores[color].hilo }}
                title={colores[color].nombre}
              />
            ))}
            {producto.colores.length > 4 && (
              <li className="pl-2.5 text-xs text-muted-foreground">
                +{producto.colores.length - 4}
              </li>
            )}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function GrillaProductos({
  productos,
  color,
  prioridad = 0,
}: {
  productos: Producto[];
  color?: ColorId;
  /** Cuántas tarjetas del inicio cargan su imagen sin esperar. */
  prioridad?: number;
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {productos.map((producto, i) => (
        <li key={producto.slug} className="flex">
          <div className="flex w-full flex-col [&>article]:flex-1">
            <TarjetaProducto
              producto={producto}
              color={color}
              prioridad={i < prioridad}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
