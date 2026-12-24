"use client";

import { SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { GrillaProductos } from "@/components/producto/tarjeta-producto";
import {
  categoriaPorId,
  categoriasActivas,
  categoriasProximas,
  colores,
  productos,
  tiposConProductos,
  type ColorId,
} from "@/data/productos";
import {
  filtrar,
  leerFiltros,
  ordenes,
  rangosPrecio,
  urlCatalogo,
  type Filtros,
} from "@/lib/catalogo";
import { cn } from "@/lib/utils";

/** El catálogo con los filtros de la dirección. */
export function CatalogoFiltrado() {
  const filtros = leerFiltros(useSearchParams());
  return <Catalogo filtros={filtros} />;
}

/** También se usa sin filtros mientras carga la página: muestra todo. */
export function Catalogo({
  filtros = { orden: "destacados" },
}: {
  filtros?: Filtros;
}) {
  const lista = filtrar(productos, filtros);
  const extras = [filtros.color, filtros.precio].filter(Boolean).length;
  // Con una sola categoría, sus tipos se muestran desde el inicio.
  const categoria = filtros.categoria
    ? categoriaPorId(filtros.categoria)
    : categoriasActivas.length === 1
      ? categoriasActivas[0]
      : undefined;
  const tipos = categoria ? tiposConProductos(categoria) : [];

  return (
    <div className="flex flex-col gap-5">
      <nav
        aria-label="Categorías"
        className="-mx-4 [scrollbar-width:none] overflow-x-auto px-4 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-2">
          {[{ id: undefined, nombre: "Todo" }, ...categoriasActivas].map(
            ({ id, nombre }) => (
              <li key={nombre}>
                <Chip
                  href={urlCatalogo(filtros, { categoria: id })}
                  activo={filtros.categoria === id}
                >
                  {nombre}
                </Chip>
              </li>
            ),
          )}
        </ul>
      </nav>

      {categoria && tipos.length > 0 && (
        <nav
          aria-label={`Tipos de ${categoria.nombre.toLowerCase()}`}
          className="-mx-4 -mt-2 [scrollbar-width:none] overflow-x-auto px-4 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden"
        >
          <ul className="flex w-max gap-2">
            {tipos.map((tipo) => {
              const activo = filtros.tipo === tipo.id;
              return (
                <li key={tipo.id}>
                  <Chip
                    href={urlCatalogo(filtros, {
                      categoria: categoria.id,
                      tipo: activo ? undefined : tipo.id,
                    })}
                    activo={activo}
                    pequeno
                  >
                    {tipo.nombre}
                  </Chip>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {categoriasProximas.length > 0 && (
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Muy pronto:</strong>{" "}
          {new Intl.ListFormat("es", { type: "conjunction" }).format(
            categoriasProximas.map((c) => c.nombre.toLowerCase()),
          )}
          .
        </p>
      )}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <details
          className="group w-full rounded-2xl border bg-card sm:w-auto sm:min-w-96"
          open={extras > 0}
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 font-bold [&::-webkit-details-marker]:hidden">
            <SlidersHorizontal className="size-4" aria-hidden="true" />
            Color y precio
            {extras > 0 && (
              <span className="rounded-full bg-primary px-2 text-xs text-primary-foreground">
                {extras}
              </span>
            )}
          </summary>
          <div className="flex flex-col gap-4 border-t p-4">
            <div>
              <p className="mb-2 text-sm font-bold" id="filtro-color">
                Color
              </p>
              <ul
                className="flex flex-wrap gap-1"
                aria-labelledby="filtro-color"
              >
                {(Object.keys(colores) as ColorId[]).map((color) => {
                  const activo = filtros.color === color;
                  return (
                    <li key={color}>
                      <Link
                        href={urlCatalogo(filtros, {
                          color: activo ? undefined : color,
                        })}
                        scroll={false}
                        aria-current={activo ? "true" : undefined}
                        title={colores[color].nombre}
                        className={cn(
                          "flex size-11 items-center justify-center rounded-full border-2",
                          activo ? "border-primary" : "border-transparent",
                        )}
                      >
                        <span
                          className="size-8 rounded-full border border-black/15"
                          style={{ backgroundColor: colores[color].hilo }}
                          aria-hidden="true"
                        />
                        <span className="sr-only">{colores[color].nombre}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-sm font-bold" id="filtro-precio">
                Precio
              </p>
              <ul
                className="flex flex-wrap gap-2"
                aria-labelledby="filtro-precio"
              >
                {rangosPrecio.map((rango) => {
                  const activo = filtros.precio === rango.id;
                  return (
                    <li key={rango.id}>
                      <Chip
                        href={urlCatalogo(filtros, {
                          precio: activo ? undefined : rango.id,
                        })}
                        activo={activo}
                        pequeno
                      >
                        {rango.nombre}
                      </Chip>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </details>

        <nav
          aria-label="Ordenar"
          className="flex flex-wrap items-center text-sm sm:gap-1"
        >
          <span className="sr-only text-muted-foreground sm:not-sr-only sm:mr-1">
            Ordenar:
          </span>
          {ordenes.map((orden) => (
            <Link
              key={orden.id}
              href={urlCatalogo(filtros, { orden: orden.id })}
              scroll={false}
              aria-current={filtros.orden === orden.id ? "true" : undefined}
              className={cn(
                "flex min-h-11 items-center rounded-lg px-2 hover:bg-muted sm:px-2.5",
                filtros.orden === orden.id &&
                  "font-bold underline underline-offset-4",
              )}
            >
              {orden.nombre}
            </Link>
          ))}
        </nav>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">
        {lista.length === 1 ? "1 producto" : `${lista.length} productos`}
      </p>

      {lista.length > 0 ? (
        <GrillaProductos
          productos={lista}
          color={filtros.color}
          prioridad={4}
        />
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed p-10 text-center">
          <p>No hay productos con esos filtros.</p>
          <Link
            href="/catalogo"
            className="inline-flex min-h-11 items-center gap-1 font-bold text-primary underline-offset-4 hover:underline"
          >
            <X className="size-4" aria-hidden="true" />
            Quitar filtros
          </Link>
        </div>
      )}
    </div>
  );
}

function Chip({
  href,
  activo,
  pequeno = false,
  children,
}: {
  href: string;
  activo: boolean;
  pequeno?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={activo ? "true" : undefined}
      className={cn(
        "flex min-h-11 items-center rounded-full border px-4 font-bold whitespace-nowrap transition-colors",
        pequeno && "min-h-10 px-3 text-sm",
        activo
          ? "border-primary bg-primary text-primary-foreground"
          : "bg-card hover:bg-muted",
      )}
    >
      {children}
    </Link>
  );
}
