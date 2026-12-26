import Link from "next/link";

import { BotonCarrito } from "@/components/carrito/boton-carrito";
import { IconoCanal } from "@/components/iconos-canales";
import { Marca } from "@/components/marca";
import { MenuMovil } from "@/components/menu-movil";
import { canales } from "@/lib/canales";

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
        <div className="flex items-center gap-1">
          {canales.map((canal) => (
            <a
              key={canal.id}
              href={canal.perfil}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden size-11 items-center justify-center rounded-lg hover:bg-muted sm:flex"
            >
              <IconoCanal canal={canal.id} className="size-6" />
              <span className="sr-only">{canal.nombre} de la tienda</span>
            </a>
          ))}
          <BotonCarrito />
        </div>
      </div>
    </header>
  );
}
