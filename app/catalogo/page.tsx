import type { Metadata } from "next";
import { Suspense } from "react";

import { Catalogo, CatalogoFiltrado } from "@/components/catalogo/catalogo";
import { canalPrincipal } from "@/lib/canales";

export const metadata: Metadata = {
  title: "Catálogo",
  description: `Tejidos a crochet hechos a mano en Lima: flores, ramos y regalos, y muy pronto amigurumis y accesorios. Filtra por color y precio, y pide por ${canalPrincipal.nombre}.`,
  alternates: { canonical: "/catalogo" },
};

export default function PaginaCatalogo() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-4 sm:px-6">
      <h1 className="text-4xl sm:text-5xl">Catálogo</h1>
      <p className="mt-2 mb-6 max-w-[60ch] text-lg text-muted-foreground">
        Todo se teje por encargo. Elige el color en la ficha de cada producto.
      </p>
      {/* Los filtros se leen de la dirección en el navegador; mientras tanto,
          y para los buscadores, se muestra el catálogo completo. */}
      <Suspense fallback={<Catalogo />}>
        <CatalogoFiltrado />
      </Suspense>
    </div>
  );
}
