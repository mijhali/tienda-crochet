import Link from "next/link";

import { BotonCarrito } from "@/components/carrito/boton-carrito";
import { Marca } from "@/components/marca";
import { MenuMovil } from "@/components/menu-movil";

export const ENLACES = [
  { href: "/catalogo", nombre: "Catálogo" },
  { href: "/sobre-mi", nombre: "Sobre mí" },
  { href: "/preguntas-frecuentes", nombre: "Preguntas" },
];

export function Cabecera() {
  return (
    <header className="sticky top-0 z-40 border-b bg-crema/95 backdrop-blur supports-backdrop-filter:bg-crema/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-1">
          <MenuMovil enlaces={ENLACES} />
          <Marca />
        </div>
        <nav aria-label="Secciones" className="hidden gap-1 md:flex">
          {ENLACES.map(({ href, nombre }) => (
            <Link
              key={href}
              href={href}
              className="flex h-11 items-center rounded-lg px-3 font-semibold hover:bg-muted"
            >
              {nombre}
            </Link>
          ))}
        </nav>
        <BotonCarrito />
      </div>
    </header>
  );
}
