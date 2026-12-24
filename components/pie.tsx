import Link from "next/link";

import { ENLACES } from "@/components/cabecera";
import { Marca } from "@/components/marca";
import { negocio } from "@/data/negocio";
import { categoriasActivas } from "@/data/productos";
import { enlaceWhatsApp } from "@/lib/whatsapp";

export function Pie() {
  return (
    <footer className="mt-16 bg-cacao text-crema">
      <div className="h-[3px] puntadas" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <Marca className="[&_span]:text-crema" />
          <p className="max-w-[30ch] text-crema/80">{negocio.frase}</p>
        </div>
        <nav aria-label="Catálogo" className="flex flex-col gap-1">
          <h2 className="mb-1 text-lg">Catálogo</h2>
          {categoriasActivas.map(({ id, nombre }) => (
            <Link
              key={id}
              href={`/catalogo?categoria=${id}`}
              className="py-1 text-crema/85 hover:text-crema hover:underline"
            >
              {nombre}
            </Link>
          ))}
        </nav>
        <nav aria-label="La tienda" className="flex flex-col gap-1">
          <h2 className="mb-1 text-lg">La tienda</h2>
          {ENLACES.slice(1).map(({ href, nombre }) => (
            <Link
              key={href}
              href={href}
              className="py-1 text-crema/85 hover:text-crema hover:underline"
            >
              {nombre === "Preguntas" ? "Preguntas frecuentes" : nombre}
            </Link>
          ))}
          <Link
            href="/carrito"
            className="py-1 text-crema/85 hover:text-crema hover:underline"
          >
            Mi pedido
          </Link>
        </nav>
        <div className="flex flex-col gap-1">
          <h2 className="mb-1 text-lg">Contacto</h2>
          <a
            href={enlaceWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 text-crema/85 hover:text-crema hover:underline"
          >
            WhatsApp
          </a>
          <a
            href={negocio.redes.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 text-crema/85 hover:text-crema hover:underline"
          >
            Instagram
          </a>
          <a
            href={negocio.redes.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1 text-crema/85 hover:text-crema hover:underline"
          >
            TikTok
          </a>
          <p className="pt-2 text-sm text-crema/70">
            Delivery a todo {negocio.ciudad}.
          </p>
        </div>
      </div>
      <p className="border-t border-crema/15 px-4 py-5 text-center text-sm text-crema/70">
        © {negocio.nombre} · Tejido a mano en {negocio.ciudad}
      </p>
    </footer>
  );
}
