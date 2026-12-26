"use client";

import { Clock, ShoppingBag } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { canalPrincipal } from "@/lib/canales";
import { useCarrito, useCarritoListo } from "@/lib/carrito";
import { diasDeTejido, totales } from "@/lib/pedido";
import { formatearPrecio } from "@/lib/precio";

import { LineaDelCarrito } from "./linea-carrito";

/** El pedido en un panel lateral: se abre al agregar un producto. */
export function PanelCarrito() {
  const listo = useCarritoListo();
  const lineas = useCarrito((estado) => estado.lineas);
  const abierto = useCarrito((estado) => estado.abierto);
  const setAbierto = useCarrito((estado) => estado.setAbierto);
  const cerrar = () => setAbierto(false);
  const { unidades, subtotal } = totales(lineas);
  const dias = diasDeTejido(lineas);

  return (
    <Sheet open={abierto && listo} onOpenChange={setAbierto}>
      <SheetContent className="flex w-full flex-col gap-0 bg-crema sm:max-w-md">
        <SheetHeader className="border-b">
          <SheetTitle className="text-2xl">Mi pedido</SheetTitle>
          <SheetDescription>
            {unidades
              ? `${unidades} ${unidades === 1 ? "producto" : "productos"}`
              : "Todavía no agregas productos."}
          </SheetDescription>
        </SheetHeader>

        {lineas.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <ShoppingBag
              className="size-12 text-muted-foreground"
              aria-hidden="true"
            />
            <p className="text-muted-foreground">
              Elige tus tejidos y aparecerán aquí.
            </p>
            <Button asChild onClick={cerrar}>
              <Link href="/catalogo">Ver el catálogo</Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y overflow-y-auto px-4">
              {lineas.map((linea) => (
                <LineaDelCarrito
                  key={linea.id}
                  linea={linea}
                  alNavegar={cerrar}
                />
              ))}
            </ul>
            <SheetFooter className="border-t bg-card">
              <div className="flex items-baseline justify-between text-base">
                <span>Total de productos</span>
                <span className="text-xl font-bold tabular-nums">
                  {formatearPrecio(subtotal)}
                </span>
              </div>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="size-4 shrink-0" aria-hidden="true" />
                Se teje en unos {dias}{" "}
                {dias === 1 ? "día hábil" : "días hábiles"}. El envío se
                coordina por {canalPrincipal.nombre}.
              </p>
              <Button asChild size="lg" className="mt-2" onClick={cerrar}>
                <Link href="/carrito">Completar el pedido</Link>
              </Button>
              <Button variant="outline" onClick={cerrar}>
                Seguir mirando
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
