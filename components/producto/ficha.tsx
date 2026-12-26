"use client";

import { Clock, Minus, Plus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useState } from "react";

import { CANTIDAD_VISTAS } from "@/components/ilustracion/ilustracion-producto";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { negocio } from "@/data/negocio";
import { colores, type ColorId, type Producto } from "@/data/productos";
import { canalPrincipal } from "@/lib/canales";
import { useCarrito } from "@/lib/carrito";
import { idLinea, MAXIMO_POR_LINEA } from "@/lib/pedido";
import { formatearPrecio } from "@/lib/precio";
import { cn } from "@/lib/utils";

import { FotoProducto } from "./foto-producto";

const LARGO_TARJETA = 150;
const LARGO_NOTA = 200;

/** Lee `?color=` del enlace (lo usa el carrito) y muestra la ficha. */
export function FichaConColor({ producto }: { producto: Producto }) {
  const pedido = useSearchParams().get("color") as ColorId | null;
  const color =
    pedido && producto.colores.includes(pedido) ? pedido : undefined;
  return <Ficha key={color} producto={producto} colorInicial={color} />;
}

/** Fotos, colores y personalización de un producto. */
export function Ficha({
  producto,
  colorInicial = producto.colores[0],
}: {
  producto: Producto;
  colorInicial?: ColorId;
}) {
  const id = useId();
  const agregar = useCarrito((estado) => estado.agregar);
  const [color, setColor] = useState<ColorId>(colorInicial);
  const [vista, setVista] = useState(0);
  const [cantidad, setCantidad] = useState(1);
  const [tarjeta, setTarjeta] = useState("");
  const [nota, setNota] = useState("");
  const vistas = producto.fotos?.length || CANTIDAD_VISTAS;

  function alAgregar(evento: React.FormEvent) {
    evento.preventDefault();
    agregar({
      id: idLinea(producto.slug, color, tarjeta, nota),
      slug: producto.slug,
      nombre: producto.nombre,
      precio: producto.precio,
      color,
      cantidad,
      diasTejido: producto.diasTejido,
      ...(tarjeta.trim() && { tarjeta: tarjeta.trim() }),
      ...(nota.trim() && { nota: nota.trim() }),
    });
    setCantidad(1);
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      <div className="flex flex-col gap-3 md:sticky md:top-24 md:self-start">
        <div className="aspect-square overflow-hidden rounded-3xl bg-muted shadow-sm">
          <FotoProducto
            producto={producto}
            color={color}
            vista={vista}
            prioridad
            tamanos="(min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="grid grid-cols-4 gap-3" role="group" aria-label="Fotos">
          {Array.from({ length: vistas }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setVista(i)}
              aria-pressed={vista === i}
              aria-label={`Ver foto ${i + 1} de ${vistas}`}
              className={cn(
                "aspect-square overflow-hidden rounded-xl border-2 bg-muted",
                vista === i ? "border-primary" : "border-transparent",
              )}
            >
              <FotoProducto
                producto={producto}
                color={color}
                vista={i}
                tamanos="120px"
              />
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={alAgregar} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl leading-tight sm:text-5xl">
            {producto.nombre}
          </h1>
          <p className="text-2xl font-bold tabular-nums">
            {formatearPrecio(producto.precio)}
          </p>
          {negocio.avisoPrecios && (
            <p className="text-sm text-muted-foreground italic">
              {negocio.avisoPrecios}
            </p>
          )}
          <p className="text-lg text-muted-foreground">{producto.resumen}</p>
        </div>

        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 font-bold">
            Color: <span className="font-normal">{colores[color].nombre}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {producto.colores.map((opcion) => (
              <label
                key={opcion}
                className="relative flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-transparent has-checked:border-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
                title={colores[opcion].nombre}
              >
                <input
                  type="radio"
                  name={`${id}-color`}
                  value={opcion}
                  checked={color === opcion}
                  onChange={() => setColor(opcion)}
                  className="sr-only"
                />
                <span
                  className="size-9 rounded-full border border-black/15 shadow-inner"
                  style={{ backgroundColor: colores[opcion].hilo }}
                  aria-hidden="true"
                />
                <span className="sr-only">{colores[opcion].nombre}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {producto.tarjeta && (
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${id}-tarjeta`} className="font-bold">
              Mensaje para la tarjeta{" "}
              <span className="font-normal text-muted-foreground">
                (opcional, gratis)
              </span>
            </Label>
            <Textarea
              id={`${id}-tarjeta`}
              value={tarjeta}
              onChange={(e) => setTarjeta(e.target.value)}
              maxLength={LARGO_TARJETA}
              rows={2}
              placeholder="Por ejemplo: ¡Feliz cumpleaños, mamá!"
              className="bg-card"
            />
            <p className="text-right text-xs text-muted-foreground">
              {tarjeta.length}/{LARGO_TARJETA}
            </p>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-nota`} className="font-bold">
            Personalízalo{" "}
            <span className="font-normal text-muted-foreground">
              (opcional)
            </span>
          </Label>
          <Textarea
            id={`${id}-nota`}
            value={nota}
            onChange={(e) => setNota(e.target.value)}
            maxLength={LARGO_NOTA}
            rows={2}
            placeholder="Por ejemplo: mitad rojas y mitad blancas, o cinta dorada"
            aria-describedby={`${id}-nota-ayuda`}
            className="bg-card"
          />
          <p id={`${id}-nota-ayuda`} className="text-sm text-muted-foreground">
            Si el cambio tiene costo extra, te lo decimos por{" "}
            {canalPrincipal.nombre} antes de tejer.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center rounded-lg border bg-card">
            <button
              type="button"
              className="inline-flex size-12 items-center justify-center rounded-l-lg hover:bg-muted disabled:opacity-40"
              onClick={() => setCantidad((n) => n - 1)}
              disabled={cantidad <= 1}
              aria-label="Quitar una unidad"
            >
              <Minus className="size-4" aria-hidden="true" />
            </button>
            <span
              className="w-10 text-center text-lg font-bold tabular-nums"
              aria-live="polite"
              aria-label={`Cantidad: ${cantidad}`}
            >
              {cantidad}
            </span>
            <button
              type="button"
              className="inline-flex size-12 items-center justify-center rounded-r-lg hover:bg-muted disabled:opacity-40"
              onClick={() => setCantidad((n) => n + 1)}
              disabled={cantidad >= MAXIMO_POR_LINEA}
              aria-label="Agregar una unidad"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
          <Button type="submit" size="lg" className="flex-1">
            Agregar al pedido · {formatearPrecio(producto.precio * cantidad)}
          </Button>
        </div>

        <p className="flex items-start gap-2 rounded-xl bg-salvia-claro p-4 text-sm">
          <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>
            Se teje por encargo en{" "}
            <strong>
              {producto.diasTejido}{" "}
              {producto.diasTejido === 1 ? "día hábil" : "días hábiles"}
            </strong>{" "}
            desde que confirmamos tu pedido.
          </span>
        </p>
      </form>
    </div>
  );
}
