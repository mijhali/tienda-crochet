import { Gift, HandHeart, Scissors, Truck } from "lucide-react";
import Link from "next/link";

import { DatosEstructurados } from "@/components/datos-estructurados";
import { IlustracionProducto } from "@/components/ilustracion/ilustracion-producto";
import { Pregunta } from "@/components/pregunta";
import { GrillaProductos } from "@/components/producto/tarjeta-producto";
import { Button } from "@/components/ui/button";
import { negocio } from "@/data/negocio";
import { gruposPreguntas } from "@/data/preguntas";
import { categorias, productoPorSlug, productos } from "@/data/productos";
import { tienda } from "@/lib/datos-estructurados";

/** Producto que representa a cada categoría en el inicio. */
const PORTADA_CATEGORIA = {
  ramos: "ramo-6-rosas",
  "flores-sueltas": "girasol",
  arreglos: "maceta-suculenta",
  regalos: "llavero-flor",
} as const;

const PASOS = [
  {
    titulo: "Elige y personaliza",
    texto:
      "Escoge tus flores, el color y, si quieres, el mensaje de la tarjeta.",
  },
  {
    titulo: "Envía tu pedido por WhatsApp",
    texto:
      "El mensaje sale listo con todo tu pedido. Te confirmamos el plazo y el envío.",
  },
  {
    titulo: "Lo tejemos y te lo llevamos",
    texto:
      "Con el adelanto empezamos a tejer, y te lo llevamos a tu casa en Lima o lo enviamos a provincia.",
  },
];

export default function Inicio() {
  const destacados = productos.filter((producto) => producto.destacado);
  const portada = productoPorSlug("ramo-primavera")!;
  const preguntas = gruposPreguntas.flatMap((g) => g.preguntas).slice(0, 3);

  return (
    <>
      <DatosEstructurados datos={tienda} />

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-8 pb-12 sm:px-6 md:grid-cols-[1.1fr_1fr] md:py-16">
        <div className="flex flex-col items-start gap-5">
          <p className="rounded-full bg-rosa-claro px-3 py-1 text-sm font-bold">
            Tejido a mano en {negocio.ciudad}
          </p>
          <h1 className="text-[clamp(2.6rem,9vw,4.6rem)] leading-[1.02] font-semibold tracking-tight">
            Flores que no se marchitan
          </h1>
          <p className="max-w-[44ch] text-lg text-muted-foreground sm:text-xl">
            Ramos, flores sueltas y regalos tejidos a crochet, uno por uno.
            Eliges los colores y el mensaje, y lo tejemos para ti.
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button asChild size="lg">
              <Link href="/catalogo">Ver el catálogo</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-card">
              <Link href="/sobre-mi">Cómo se tejen</Link>
            </Button>
          </div>
        </div>
        <Link
          href={`/producto/${portada.slug}`}
          className="mx-auto block aspect-square w-full max-w-md overflow-hidden rounded-[2.5rem] shadow-lg ring-8 ring-card"
          aria-label={`Ver ${portada.nombre}`}
        >
          <IlustracionProducto producto={portada} className="size-full" />
        </Link>
      </section>

      <section aria-label="Por qué elegirnos" className="bg-salvia-claro">
        <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6">
          {[
            { icono: HandHeart, texto: "Hechas a mano, una por una" },
            { icono: Gift, texto: "Con tarjeta escrita a mano, sin costo" },
            {
              icono: Truck,
              texto: `Envíos a todo ${negocio.ciudad} y a provincias`,
            },
          ].map(({ icono: Icono, texto }) => (
            <li key={texto} className="flex items-center gap-3 font-bold">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-salvia">
                <Icono className="size-5" aria-hidden="true" />
              </span>
              {texto}
            </li>
          ))}
        </ul>
      </section>

      <section
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
        aria-labelledby="categorias"
      >
        <h2 id="categorias" className="mb-6 text-3xl sm:text-4xl">
          ¿Qué estás buscando?
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {categorias.map((categoria) => {
            const producto = productoPorSlug(PORTADA_CATEGORIA[categoria.id])!;
            return (
              <li key={categoria.id}>
                <Link
                  href={`/catalogo?categoria=${categoria.id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card hover:shadow-md"
                >
                  <span
                    className="aspect-[4/3] overflow-hidden"
                    aria-hidden="true"
                  >
                    <IlustracionProducto
                      producto={producto}
                      vista={2}
                      className="size-full transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </span>
                  <span className="flex flex-col gap-1 p-3 sm:p-4">
                    <span className="font-heading text-xl">
                      {categoria.nombre}
                    </span>
                    <span className="hidden text-sm text-muted-foreground sm:block">
                      {categoria.descripcion}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section
        className="mx-auto max-w-6xl px-4 pb-14 sm:px-6"
        aria-labelledby="destacados"
      >
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 id="destacados" className="text-3xl sm:text-4xl">
            Los más pedidos
          </h2>
          <Link
            href="/catalogo"
            className="flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline"
          >
            Ver todo
          </Link>
        </div>
        <GrillaProductos productos={destacados} />
      </section>

      <section className="bg-rosa-claro/60" aria-labelledby="como-pedir">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 id="como-pedir" className="mb-8 text-3xl sm:text-4xl">
            Cómo pedir
          </h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {PASOS.map(({ titulo, texto }, i) => (
              <li
                key={titulo}
                className="flex gap-4 rounded-2xl bg-card p-5 shadow-xs"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-xl text-primary-foreground">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-xl">{titulo}</h3>
                  <p className="text-muted-foreground">{texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2">
        <div className="flex flex-col items-start gap-4">
          <h2 className="text-3xl sm:text-4xl">Hechas con paciencia</h2>
          <p className="text-lg text-muted-foreground">
            Cada rosa lleva unas dos horas de tejido: los pétalos se tejen en
            una sola tira, se enrollan a mano y se cosen uno por uno. Usamos
            hilo de algodón peinado, que no se deshilacha y mantiene el color.
          </p>
          <Button asChild variant="outline" className="bg-card">
            <Link href="/sobre-mi">
              <Scissors aria-hidden="true" />
              Conoce el proceso
            </Link>
          </Button>
        </div>
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl sm:text-4xl">Preguntas frecuentes</h2>
          <div className="flex flex-col gap-2">
            {preguntas.map((p) => (
              <Pregunta key={p.pregunta} {...p} />
            ))}
          </div>
          <Link
            href="/preguntas-frecuentes"
            className="flex min-h-11 items-center font-bold text-primary underline-offset-4 hover:underline"
          >
            Ver todas las preguntas
          </Link>
        </div>
      </section>
    </>
  );
}
