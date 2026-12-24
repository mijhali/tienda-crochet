import {
  Flower2,
  HeartHandshake,
  Infinity as Siempre,
  Leaf,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { IlustracionProducto } from "@/components/ilustracion/ilustracion-producto";
import { Button } from "@/components/ui/button";
import { negocio } from "@/data/negocio";
import { productoPorSlug, type ColorId } from "@/data/productos";

export const metadata: Metadata = {
  title: "Sobre mí y cómo se tejen",
  description: `Quién teje los productos de ${negocio.nombre} y cómo se teje una flor a crochet: hilo de algodón, pétalos, tallo forrado y envoltura a mano.`,
  alternates: { canonical: "/sobre-mi" },
};

/**
 * Pasos del tejido. Cada paso se ilustra con un producto; cuando haya
 * fotos del proceso, se pueden mostrar en su lugar.
 */
const PASOS: {
  titulo: string;
  tiempo: string;
  texto: string;
  producto: string;
  color: ColorId;
  vista: number;
}[] = [
  {
    titulo: "Elegir el hilo",
    tiempo: "10 minutos",
    texto:
      "Uso hilo de algodón peinado: tiene un brillo suave, no suelta pelusa y el color no se va con el tiempo. Se combinan los tonos que pediste con el verde de las hojas.",
    producto: "margarita",
    color: "celeste",
    vista: 1,
  },
  {
    titulo: "Tejer los pétalos",
    tiempo: "1 hora por flor",
    texto:
      "Los pétalos de una rosa salen de una sola tira de cadenetas y puntos altos que se va abriendo. Para un girasol, cada pétalo se teje aparte y el centro va en punto puff.",
    producto: "rosa",
    color: "rosado",
    vista: 1,
  },
  {
    titulo: "Enrollar y coser",
    tiempo: "30 minutos",
    texto:
      "La tira se enrolla a mano sobre sí misma, cuidando que cada vuelta quede un poco más abierta, y se cose por la base para que no se desarme.",
    producto: "rosa",
    color: "rojo",
    vista: 0,
  },
  {
    titulo: "Tallo y hojas",
    tiempo: "20 minutos",
    texto:
      "El tallo es de alambre forrado con hilo verde, vuelta por vuelta. Las hojas se tejen aparte y se cosen al tallo: así la flor se puede doblar sin romperse.",
    producto: "tulipan",
    color: "amarillo",
    vista: 0,
  },
  {
    titulo: "Armar y envolver",
    tiempo: "30 minutos",
    texto:
      "Se arma el ramo, se envuelve en papel kraft con cinta de tela y se escribe a mano la tarjeta. Viaja en una caja para que llegue como salió.",
    producto: "ramo-6-rosas",
    color: "palo-rosa",
    vista: 2,
  },
];

const VENTAJAS = [
  {
    icono: Siempre,
    texto: "Hilo de algodón que no suelta pelusa ni pierde el color.",
  },
  { icono: Leaf, texto: "Flores que no se marchitan ni necesitan agua." },
  {
    icono: HeartHandshake,
    texto: "Cada pieza es única, tejida a mano en Lima.",
  },
];

export default function SobreMi() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-4 sm:px-6">
      <section className="grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl sm:text-5xl">Sobre mí</h1>
          <p className="text-lg">
            Hola. Soy quien teje cada pieza de {negocio.nombre}. Empecé tejiendo
            flores para regalar en cumpleaños y, como duraban años y todos
            querían una, decidí tejer por encargo. Ahora empiezo con flores, y
            muy pronto vendrán amigurumis, accesorios y más.
          </p>
          <p className="text-lg text-muted-foreground">
            Cada pedido se teje desde cero con los colores que eliges. Por eso
            no hay dos piezas iguales, y por eso te pido unos días: un tejido
            bien hecho no se apura.
          </p>
          <ul className="mt-2 flex flex-col gap-3">
            {VENTAJAS.map(({ icono: Icono, texto }) => (
              <li key={texto} className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-salvia-claro text-salvia">
                  <Icono className="size-5" aria-hidden="true" />
                </span>
                {texto}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-full shadow-lg ring-8 ring-card">
          <IlustracionProducto
            producto={productoPorSlug("ramo-girasoles")!}
            className="size-full"
          />
        </div>
      </section>

      <section aria-labelledby="como-se-tejen" className="mt-16">
        <h2 id="como-se-tejen" className="text-3xl sm:text-4xl">
          Cómo se teje una flor
        </h2>
        <p className="mt-2 mb-8 max-w-[60ch] text-lg text-muted-foreground">
          Una rosa con tallo toma unas dos horas y media. Así es el proceso:
        </p>
        <ol className="flex flex-col gap-5">
          {PASOS.map((paso, i) => (
            <li
              key={paso.titulo}
              className="grid items-center gap-4 overflow-hidden rounded-3xl bg-card shadow-xs sm:grid-cols-[12rem_1fr]"
            >
              <div className="aspect-[2/1] sm:aspect-square sm:h-full">
                <IlustracionProducto
                  producto={productoPorSlug(paso.producto)!}
                  color={paso.color}
                  vista={paso.vista}
                  className="size-full"
                />
              </div>
              <div className="flex flex-col gap-2 p-5 sm:pl-2">
                <p className="text-sm font-bold text-primary">
                  Paso {i + 1} · {paso.tiempo}
                </p>
                <h3 className="text-2xl">{paso.titulo}</h3>
                <p className="text-muted-foreground">{paso.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 flex flex-col items-center gap-4 rounded-3xl bg-rosa-claro/60 p-8 text-center">
        <Flower2 className="size-10 text-primary" aria-hidden="true" />
        <h2 className="text-3xl">¿Te tejo algo?</h2>
        <p className="max-w-[48ch] text-lg">
          Elige en el catálogo o escríbeme si tienes una idea especial: un ramo
          de novia, un amigurumi, recuerdos para un evento o tu flor favorita.
        </p>
        <Button asChild size="lg">
          <Link href="/catalogo">Ver el catálogo</Link>
        </Button>
      </section>
    </div>
  );
}
