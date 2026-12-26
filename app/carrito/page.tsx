import type { Metadata } from "next";

import { FormularioPedido } from "@/components/carrito/formulario-pedido";
import { canalPrincipal } from "@/lib/canales";

export const metadata: Metadata = {
  title: "Mi pedido",
  description: `Revisa tus tejidos y envía el pedido por ${canalPrincipal.nombre}.`,
  alternates: { canonical: "/carrito" },
  robots: { index: false },
};

export default function PaginaCarrito() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-4 sm:px-6">
      <h1 className="mb-6 text-4xl sm:text-5xl">Mi pedido</h1>
      <FormularioPedido />
    </div>
  );
}
