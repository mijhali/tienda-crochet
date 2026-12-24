"use client";

import { ShoppingBag } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCarrito, useCarritoListo } from "@/lib/carrito";
import { totales } from "@/lib/pedido";

export function BotonCarrito() {
  const listo = useCarritoListo();
  const lineas = useCarrito((estado) => estado.lineas);
  const setAbierto = useCarrito((estado) => estado.setAbierto);
  const unidades = listo ? totales(lineas).unidades : 0;

  return (
    <Button
      variant="outline"
      className="relative bg-card"
      onClick={() => setAbierto(true)}
      aria-label={
        unidades
          ? `Ver mi pedido: ${unidades} ${unidades === 1 ? "producto" : "productos"}`
          : "Ver mi pedido"
      }
    >
      <ShoppingBag className="size-5" aria-hidden="true" />
      <span className="hidden sm:inline">Mi pedido</span>
      {unidades > 0 && (
        <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground tabular-nums">
          {unidades > 99 ? "99+" : unidades}
        </span>
      )}
    </Button>
  );
}
