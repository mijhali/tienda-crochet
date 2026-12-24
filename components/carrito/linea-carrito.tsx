"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";

import { FotoProducto } from "@/components/producto/foto-producto";
import { colores, productoPorSlug } from "@/data/productos";
import { useCarrito } from "@/lib/carrito";
import { MAXIMO_POR_LINEA, type LineaCarrito } from "@/lib/pedido";
import { formatearPrecio } from "@/lib/precio";

export function LineaDelCarrito({
  linea,
  alNavegar,
}: {
  linea: LineaCarrito;
  /** Cierra el panel lateral al ir al producto. */
  alNavegar?: () => void;
}) {
  const cambiarCantidad = useCarrito((estado) => estado.cambiarCantidad);
  const quitar = useCarrito((estado) => estado.quitar);
  const producto = productoPorSlug(linea.slug);
  const color = colores[linea.color];
  const nombre = `${linea.nombre} ${color.nombre.toLowerCase()}`;

  return (
    <li className="flex gap-3 py-4">
      <Link
        href={`/producto/${linea.slug}?color=${linea.color}`}
        onClick={alNavegar}
        className="size-20 shrink-0 overflow-hidden rounded-xl bg-muted"
        tabIndex={-1}
        aria-hidden="true"
      >
        {producto && (
          <FotoProducto
            producto={producto}
            color={linea.color}
            tamanos="80px"
          />
        )}
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-2">
          <div className="min-w-0">
            <Link
              href={`/producto/${linea.slug}?color=${linea.color}`}
              onClick={alNavegar}
              className="leading-snug font-bold hover:underline"
            >
              {linea.nombre}
            </Link>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <span
                className="size-3 rounded-full border border-black/15"
                style={{ backgroundColor: color.hilo }}
                aria-hidden="true"
              />
              {color.nombre}
            </p>
          </div>
          <p className="shrink-0 font-bold tabular-nums">
            {formatearPrecio(linea.precio * linea.cantidad)}
          </p>
        </div>
        {linea.tarjeta && (
          <p className="mt-1 text-sm break-words">
            <span className="text-muted-foreground">Tarjeta:</span> «
            {linea.tarjeta}»
          </p>
        )}
        {linea.nota && (
          <p className="mt-1 text-sm break-words">
            <span className="text-muted-foreground">Personalización:</span>{" "}
            {linea.nota}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex items-center rounded-lg border bg-card">
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-l-lg hover:bg-muted disabled:opacity-40"
              onClick={() => cambiarCantidad(linea.id, linea.cantidad - 1)}
              disabled={linea.cantidad <= 1}
              aria-label={`Quitar una unidad de ${nombre}`}
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span
              className="w-8 text-center font-bold tabular-nums"
              aria-live="polite"
              aria-label={`Cantidad: ${linea.cantidad}`}
            >
              {linea.cantidad}
            </span>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-r-lg hover:bg-muted disabled:opacity-40"
              onClick={() => cambiarCantidad(linea.id, linea.cantidad + 1)}
              disabled={linea.cantidad >= MAXIMO_POR_LINEA}
              aria-label={`Agregar una unidad de ${nombre}`}
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => quitar(linea.id)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            aria-label={`Quitar ${nombre} del pedido`}
          >
            <Trash2 className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Quitar</span>
          </button>
        </div>
      </div>
    </li>
  );
}
