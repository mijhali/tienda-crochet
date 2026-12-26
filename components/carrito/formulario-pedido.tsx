"use client";

import { CalendarClock, CircleCheck, Copy, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

import { IconoCanal } from "@/components/iconos-canales";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { negocio } from "@/data/negocio";
import { canales, canalPrincipal, type Canal } from "@/lib/canales";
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

/** Copia con un área de texto oculta, para navegadores sin portapapeles. */
function copiarConSeleccion(texto: string) {
  const area = document.createElement("textarea");
  area.value = texto;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.append(area);
  area.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
  }
}

async function copiarTexto(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    return copiarConSeleccion(texto);
  }
}

/** Lo que pasó al enviar por un canal que no recibe el texto escrito. */
type Envio = { canal: Canal; mensaje: string; copiado: boolean };

/** Pedido completo con datos de entrega; se envía por el canal de mensajes. */
export function FormularioPedido() {
  const id = useId();
  const listo = useCarritoListo();
  const lineas = useCarrito((estado) => estado.lineas);
  const datos = useCarrito((estado) => estado.datos);
  const cambiarDatos = useCarrito((estado) => estado.cambiarDatos);
  const [faltaNombre, setFaltaNombre] = useState(false);
  const [envio, setEnvio] = useState<Envio | null>(null);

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

  function enviar(canal: Canal) {
    if (!datos.nombre.trim()) {
      setFaltaNombre(true);
      document.getElementById(`${id}-nombre`)?.focus();
      return;
    }
    const mensaje = mensajePedido(negocio.nombre, lineas, {
      ...datos,
      entrega,
    });
    if (!canal.copiarMensaje) {
      setEnvio(null);
      window.open(canal.chat(mensaje), "_blank", "noopener,noreferrer");
      return;
    }
    // Se copia antes de abrir la pestaña: después la página pierde el foco
    // y el navegador ya no deja escribir en el portapapeles.
    const copia = copiarTexto(mensaje);
    window.open(canal.chat(), "_blank", "noopener,noreferrer");
    void copia.then((copiado) => setEnvio({ canal, mensaje, copiado }));
  }

  function alEnviar(evento: React.FormEvent) {
    evento.preventDefault();
    enviar(canalPrincipal);
  }

  async function copiarDeNuevo() {
    if (!envio) return;
    const copiado = await copiarTexto(envio.mensaje);
    setEnvio({ ...envio, copiado });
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
            : `El envío se suma aparte: te lo confirmamos por ${canalPrincipal.nombre} según el lugar.`}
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
              La dirección exacta la coordinamos por {canalPrincipal.nombre}.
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
                  te decimos por {canalPrincipal.nombre} si llegamos a tejerlo a
                  tiempo.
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

        <div className="flex flex-col gap-2">
          {canales.map((canal, i) => (
            <Button
              key={canal.id}
              type={i === 0 ? "submit" : "button"}
              variant={i === 0 ? "default" : "outline"}
              size="lg"
              className="w-full"
              onClick={i === 0 ? undefined : () => enviar(canal)}
            >
              <IconoCanal canal={canal.id} />
              Pedir por {canal.nombre}
            </Button>
          ))}
        </div>
        {/* Siempre presente para que el lector de pantalla anuncie el aviso. */}
        <div role="status">
          {envio ? (
            <AvisoEnvio envio={envio} alCopiar={copiarDeNuevo} />
          ) : (
            <p className="text-center text-sm text-muted-foreground">
              {canalPrincipal.copiarMensaje
                ? `Copiamos tu pedido y se abre ${canalPrincipal.nombre}: solo pégalo en el chat y envíalo.`
                : `Se abre ${canalPrincipal.nombre} con tu pedido escrito.`}{" "}
              Aún no pagas nada: primero te confirmamos el plazo y el envío.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

function AvisoEnvio({
  envio,
  alCopiar,
}: {
  envio: Envio;
  alCopiar: () => void;
}) {
  const { canal, mensaje, copiado } = envio;
  const abrirChat = (
    <a
      href={canal.chat()}
      target="_blank"
      rel="noopener noreferrer"
      className="font-bold text-primary underline underline-offset-2"
    >
      Abrir el chat de {canal.nombre}
    </a>
  );
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-salvia-claro p-4 text-sm">
      {copiado ? (
        <>
          <p className="flex gap-2 text-base">
            <CircleCheck
              className="mt-0.5 size-5 shrink-0 text-[#2f6b47]"
              aria-hidden="true"
            />
            <span>
              <strong>Pedido copiado.</strong> Pégalo en el chat de{" "}
              {canal.nombre} y envíalo.
            </span>
          </p>
          <p>
            ¿No se abrió {canal.nombre}? {abrirChat}
          </p>
        </>
      ) : (
        <>
          <p className="text-base">
            <strong>No pudimos copiar el pedido.</strong> Cópialo de aquí y
            pégalo en el chat de {canal.nombre}:
          </p>
          <Textarea
            value={mensaje}
            readOnly
            rows={8}
            aria-label="Texto de tu pedido"
            onFocus={(e) => e.currentTarget.select()}
            className="bg-card"
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button type="button" variant="outline" onClick={alCopiar}>
              <Copy aria-hidden="true" />
              Copiar el pedido
            </Button>
            {abrirChat}
          </div>
        </>
      )}
    </div>
  );
}
