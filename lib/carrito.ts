"use client";

import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import {
  MAXIMO_POR_LINEA,
  type DatosEntrega,
  type LineaCarrito,
} from "@/lib/pedido";

type EstadoCarrito = {
  lineas: LineaCarrito[];
  /** Se guardan para no tener que escribirlos en cada pedido. */
  datos: DatosEntrega;
  abierto: boolean;
  agregar: (linea: LineaCarrito) => void;
  cambiarCantidad: (id: string, cantidad: number) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
  cambiarDatos: (datos: Partial<DatosEntrega>) => void;
  setAbierto: (abierto: boolean) => void;
};

const limitar = (cantidad: number) =>
  Math.max(1, Math.min(Math.round(cantidad) || 1, MAXIMO_POR_LINEA));

export const useCarrito = create<EstadoCarrito>()(
  persist(
    (set) => ({
      lineas: [],
      datos: {
        nombre: "",
        entrega: "delivery",
        lugar: "",
        fecha: "",
        comentario: "",
      },
      abierto: false,
      agregar: (nueva) =>
        set((estado) => {
          const existente = estado.lineas.find((l) => l.id === nueva.id);
          return {
            abierto: true,
            lineas: existente
              ? estado.lineas.map((l) =>
                  l.id === nueva.id
                    ? { ...l, cantidad: limitar(l.cantidad + nueva.cantidad) }
                    : l,
                )
              : [
                  ...estado.lineas,
                  { ...nueva, cantidad: limitar(nueva.cantidad) },
                ],
          };
        }),
      cambiarCantidad: (id, cantidad) =>
        set((estado) => ({
          lineas: estado.lineas.map((l) =>
            l.id === id ? { ...l, cantidad: limitar(cantidad) } : l,
          ),
        })),
      quitar: (id) =>
        set((estado) => ({
          lineas: estado.lineas.filter((l) => l.id !== id),
        })),
      vaciar: () => set({ lineas: [] }),
      cambiarDatos: (datos) =>
        set((estado) => ({ datos: { ...estado.datos, ...datos } })),
      setAbierto: (abierto) => set({ abierto }),
    }),
    {
      name: "miinos:carrito",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // El panel lateral siempre empieza cerrado.
      partialize: ({ lineas, datos }) => ({ lineas, datos }),
      // Se lee de localStorage después de montar (HidratarCarrito), así el
      // HTML del servidor y el primer render del navegador coinciden.
      skipHydration: true,
    },
  ),
);

/** true cuando el carrito ya se leyó de localStorage. */
export function useCarritoListo() {
  return useSyncExternalStore(
    (avisar) => useCarrito.persist.onFinishHydration(avisar),
    () => useCarrito.persist.hasHydrated(),
    () => false,
  );
}
