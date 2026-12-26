"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { IconoCanal } from "@/components/iconos-canales";
import { Marca } from "@/components/marca";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { canales } from "@/lib/canales";

/** En el celular, las secciones van en un panel que sale por la izquierda. */
export function MenuMovil({
  enlaces,
}: {
  enlaces: { href: string; nombre: string }[];
}) {
  const [abierto, setAbierto] = useState(false);
  return (
    <Sheet open={abierto} onOpenChange={setAbierto}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="-ml-2 md:hidden">
          <Menu className="size-6" aria-hidden="true" />
          <span className="sr-only">Abrir el menú</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="bg-crema">
        <SheetHeader className="border-b">
          <SheetTitle className="sr-only">Menú</SheetTitle>
          <SheetDescription className="sr-only">
            Secciones de la tienda
          </SheetDescription>
          <Marca />
        </SheetHeader>
        <nav aria-label="Secciones" className="flex flex-col px-2">
          {[{ href: "/", nombre: "Inicio" }, ...enlaces].map(
            ({ href, nombre }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setAbierto(false)}
                className="flex min-h-12 items-center rounded-lg px-3 font-heading text-xl hover:bg-muted"
              >
                {nombre}
              </Link>
            ),
          )}
        </nav>
        <div className="mt-auto flex flex-col border-t px-2 py-3">
          {canales.map((canal) => (
            <a
              key={canal.id}
              href={canal.perfil}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 items-center gap-3 rounded-lg px-3 font-bold hover:bg-muted"
            >
              <IconoCanal canal={canal.id} className="size-6" />
              {canal.id === "whatsapp"
                ? "Escríbenos por WhatsApp"
                : `Síguenos en ${canal.nombre}`}
            </a>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  );
}
