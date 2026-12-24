"use client";

import { CalendarClock, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { negocio } from "@/data/negocio";
import { useCarrito, useCarritoListo } from "@/lib/carrito";
import {
  diasDeTejido,
  formasEntrega,
  formatearFecha,
  mensajePedido,
  sumarDiasHabiles,
  totales,
  type FormaEntrega,
} from "@/lib/pedido";
import { formatearPrecio } from "@/lib/precio";
import { enlaceWhatsApp } from "@/lib/whatsapp";

import { LineaDelCarrito } from "./linea-carrito";

/** Fecha de hoy en Lima, "AAAA-MM-DD". */
function hoyEnLima() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima" }).format(
    new Date(),
  );
}

const LUGAR: Record<FormaEntrega, { etiqueta: string; ejemplo: string }> = {
  delivery: { etiqueta: "Distrito", ejemplo: "Por ejemplo: Miraflores" },
  recojo: { etiqueta: "", ejemplo: "" },
  provincia: { etiqueta: "Ciudad", ejemplo: "Por ejemplo: Arequipa" },
};

/** Pedido completo con datos de entrega; se envía por WhatsApp. */
export function FormularioPedido() {
  const id = useId();
  const listo = useCarritoListo();
  const lineas = useCarrito((estado) => estado.lineas);
  const datos = useCarrito((estado) => estado.datos);
  const cambiarDatos = useCarrito((estado) => estado.cambiarDatos);
  const [faltaNombre, setFaltaNombre] = useState(false);

  if (!listo) {
    return <p className="py-10 text-muted-foreground">Cargando tu pedido…</p>;
  }

  if (lineas.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed bg-card p-10 text-center">
        <ShoppingBag
          className="size-12 text-muted-foreground"
          aria-hidden="true"
        />
        <p className="text-lg">Todavía no agregas productos a tu pedido.</p>
        <Button asChild size="lg">
          <Link href="/catalogo">Ver el catálogo</Link>
        </Button>
      </div>
    );
  }

  const { subtotal } = totales(lineas);
  const dias = diasDeTejido(lineas);
  // Un día más para coordinar el adelanto y el envío.
  const lista = sumarDiasHabiles(hoyEnLima(), dias + 1);
  const apurado = Boolean(datos.fecha) && datos.fecha < lista;
  // Si cambió lo que se ofrece, una elección guardada antes ya no vale.
  const entrega = negocio.entregas.includes(datos.entrega)
    ? datos.entrega
    : negocio.entregas[0];
  const lugar = LUGAR[entrega];

  function alEnviar(evento: React.FormEvent) {
    evento.preventDefault();
    if (!datos.nombre.trim()) {
      setFaltaNombre(true);
      document.getElementById(`${id}-nombre`)?.focus();
      return;
    }
    const mensaje = mensajePedido(negocio.nombre, lineas, {
      ...datos,
      entrega,
    });
    window.open(enlaceWhatsApp(mensaje), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
      <section
        aria-labelledby="productos"
        className="rounded-3xl bg-card p-4 shadow-xs sm:p-6"
      >
        <h2 id="productos" className="text-2xl">
          Tu pedido
        </h2>
        <ul className="divide-y">
          {lineas.map((linea) => (
            <LineaDelCarrito key={linea.id} linea={linea} />
          ))}
        </ul>
        <div className="flex items-baseline justify-between border-t pt-4 text-lg">
          <span>Total de productos</span>
          <span className="text-2xl font-bold tabular-nums">
            {formatearPrecio(subtotal)}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          {entrega === "recojo"
            ? "El recojo no tiene costo."
            : "El envío se suma aparte: te lo confirmamos por WhatsApp según el lugar."}
        </p>
        {negocio.avisoPrecios && (
          <p className="mt-1 text-sm text-muted-foreground italic">
            {negocio.avisoPrecios}
          </p>
        )}
      </section>

      <form
        onSubmit={alEnviar}
        noValidate
        aria-labelledby="entrega"
        className="flex flex-col gap-5 rounded-3xl bg-card p-4 shadow-xs sm:p-6 lg:sticky lg:top-24"
      >
        <h2 id="entrega" className="text-2xl">
          Datos para la entrega
        </h2>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-nombre`} className="font-bold">
            Tu nombre
          </Label>
          <Input
            id={`${id}-nombre`}
            value={datos.nombre}
            onChange={(e) => {
              cambiarDatos({ nombre: e.target.value });
              setFaltaNombre(false);
            }}
            autoComplete="given-name"
            maxLength={60}
            required
            aria-invalid={faltaNombre || undefined}
            aria-describedby={faltaNombre ? `${id}-nombre-error` : undefined}
            className="h-11"
          />
          {faltaNombre && (
            <p
              id={`${id}-nombre-error`}
              className="text-sm font-bold text-destructive"
            >
              Escribe tu nombre para saber de quién es el pedido.
            </p>
          )}
        </div>

        {negocio.entregas.length > 1 ? (
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-2 font-bold">Entrega</legend>
            {negocio.entregas.map((forma) => (
              <label
                key={forma}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3 has-checked:border-primary has-checked:bg-rosa-claro/50"
              >
                <input
                  type="radio"
                  name={`${id}-entrega`}
                  value={forma}
                  checked={entrega === forma}
                  onChange={() => cambiarDatos({ entrega: forma })}
                  className="size-4 accent-primary"
                />
                {formasEntrega[forma]}
              </label>
            ))}
          </fieldset>
        ) : (
          <p className="flex flex-col gap-1">
            <span className="font-bold">Entrega</span>
            {formasEntrega[entrega]}
          </p>
        )}

        {lugar.etiqueta && (
          <div className="flex flex-col gap-2">
            <Label htmlFor={`${id}-lugar`} className="font-bold">
              {lugar.etiqueta}
            </Label>
            <Input
              id={`${id}-lugar`}
              value={datos.lugar}
              onChange={(e) => cambiarDatos({ lugar: e.target.value })}
              placeholder={lugar.ejemplo}
              maxLength={60}
              className="h-11"
            />
            <p className="text-sm text-muted-foreground">
              La dirección exacta la coordinamos por WhatsApp.
            </p>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-fecha`} className="font-bold">
            ¿Para cuándo lo necesitas?{" "}
            <span className="font-normal text-muted-foreground">
              (opcional)
            </span>
          </Label>
          <Input
            id={`${id}-fecha`}
            type="date"
            value={datos.fecha}
            min={hoyEnLima()}
            onChange={(e) => cambiarDatos({ fecha: e.target.value })}
            aria-describedby={`${id}-plazo`}
            className="h-11"
          />
          <p
            id={`${id}-plazo`}
            className="flex gap-2 rounded-xl bg-salvia-claro p-3 text-sm"
            aria-live="polite"
          >
            <CalendarClock
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>
              {apurado ? (
                <>
                  <strong>Es una fecha cercana.</strong> Envía el pedido igual:
                  te decimos por WhatsApp si llegamos a tejerlo a tiempo.
                </>
              ) : (
                <>
                  Tejerlo toma unos {dias}{" "}
                  {dias === 1 ? "día hábil" : "días hábiles"}: si confirmas hoy,
                  estaría listo desde el{" "}
                  <strong>{formatearFecha(lista)}</strong>.
                </>
              )}
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${id}-comentario`} className="font-bold">
            Comentario{" "}
            <span className="font-normal text-muted-foreground">
              (opcional)
            </span>
          </Label>
          <Textarea
            id={`${id}-comentario`}
            value={datos.comentario}
            onChange={(e) => cambiarDatos({ comentario: e.target.value })}
            maxLength={300}
            rows={3}
            placeholder="Por ejemplo: es sorpresa, no llamar al timbre"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full bg-[#1f7a4d] hover:bg-[#1a6942]"
        >
          <IconoWhatsApp />
          Enviar pedido por WhatsApp
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Se abre WhatsApp con tu pedido escrito. Aún no pagas nada: primero te
          confirmamos el plazo y el envío.
        </p>
      </form>
    </div>
  );
}

function IconoWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-current">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
    </svg>
  );
}
