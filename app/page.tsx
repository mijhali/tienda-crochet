import { Gift, HandHeart, Scissors, Sparkles, Truck } from "lucide-react";
import Link from "next/link";

import { DatosEstructurados } from "@/components/datos-estructurados";
import { Pregunta } from "@/components/pregunta";
import { FotoProducto } from "@/components/producto/foto-producto";
import { GrillaProductos } from "@/components/producto/tarjeta-producto";
import { Button } from "@/components/ui/button";
import { negocio } from "@/data/negocio";
import { gruposPreguntas } from "@/data/preguntas";
import {
  categoriasActivas,
  categoriasProximas,
  productoPorSlug,
  productos,
  tiposConProductos,
  type Producto,
} from "@/data/productos";
import { canalPrincipal } from "@/lib/canales";
import { tienda } from "@/lib/datos-estructurados";

const PASOS = [
  {
    titulo: "Elige y personaliza",
    texto:
      "Escoge tu tejido, el color y, si quieres, el mensaje de la tarjeta.",
  },
  {
    titulo: `Envía tu pedido por ${canalPrincipal.nombre}`,
    texto: canalPrincipal.copiarMensaje
      ? "Copiamos tu pedido completo: solo lo pegas en el chat. Te confirmamos el precio, el plazo y el envío."
      : "El mensaje sale listo con todo tu pedido. Te confirmamos el precio, el plazo y el envío.",
  },
  {
    titulo: "Lo tejemos y te lo llevamos",
    texto: `Con el adelanto empezamos a tejer, y te lo llevamos a tu casa en ${negocio.ciudad}.`,
  },
];

/** Producto que representa a una categoría o a un tipo en el inicio. */
function portada(categoria: string, slug?: string): Producto | undefined {
  return (
    (slug && productoPorSlug(slug)) ||
    productos.find((p) => p.categoria === categoria && p.destacado) ||
    productos.find((p) => p.categoria === categoria)
  );
}

function TarjetaSeccion({
  href,
  nombre,
  descripcion,
  producto,
}: {
  href: string;
  nombre: string;
  descripcion: string;
  producto?: Producto;
}) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border bg-card hover:shadow-md"
    >
      <span
        className="aspect-[4/3] overflow-hidden bg-muted"
        aria-hidden="true"
      >
        {producto && (
          <FotoProducto
            producto={producto}
            vista={2}
            className="transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
          />
        )}
      </span>
      <span className="flex flex-col gap-1 p-3 sm:p-4">
        <span className="font-heading text-xl">{nombre}</span>
        <span className="hidden text-sm text-muted-foreground sm:block">
          {descripcion}
        </span>
      </span>
    </Link>
  );
}

export default function Inicio() {
  const destacados = productos.filter((producto) => producto.destacado);
  const principal = productoPorSlug("ramo-primavera") ?? productos[0];
  const preguntas = gruposPreguntas.flatMap((g) => g.preguntas).slice(0, 3);
  // La categoría destacada se muestra por tipos; las demás, como tarjetas.
  const [primera, ...otras] = categoriasActivas;
  const tarjetas = primera
    ? [
        ...tiposConProductos(primera).map((tipo) => ({
          id: tipo.id,
          href: `/catalogo?categoria=${primera.id}&tipo=${tipo.id}`,
          nombre: tipo.nombre,
          descripcion: tipo.descripcion,
          producto: portada(primera.id, tipo.portada),
        })),
        ...otras.map((categoria) => ({
          id: categoria.id,
          href: `/catalogo?categoria=${categoria.id}`,
          nombre: categoria.nombre,
          descripcion: categoria.descripcion,
          producto: portada(categoria.id),
        })),
      ]
    : [];

  return (
    <>
      <DatosEstructurados datos={tienda} />

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 pt-8 pb-12 sm:px-6 md:grid-cols-[1.1fr_1fr] md:py-16">
        <div className="flex flex-col items-start gap-5">
          <p className="rounded-full bg-rosa-claro px-3 py-1 text-sm font-bold">
            Tejido a mano en {negocio.ciudad}
          </p>
          <h1 className="text-[clamp(2.6rem,9vw,3.9rem)] leading-[1.04] font-semibold tracking-tight">
            Tejidos a crochet, punto por punto
          </h1>
          <p className="max-w-[44ch] text-lg text-muted-foreground sm:text-xl">
            Empezamos con flores que no se marchitan: ramos, flores sueltas y
            detalles para regalar. Eliges los colores y el mensaje, y lo tejemos
            para ti.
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
        {principal && (
          <Link
            href={`/producto/${principal.slug}`}
            className="mx-auto block aspect-square w-full max-w-md overflow-hidden rounded-[2.5rem] shadow-lg ring-8 ring-card"
            aria-label={`Ver ${principal.nombre}`}
          >
            <FotoProducto producto={principal} prioridad />
          </Link>
        )}
      </section>

      <section aria-label="Por qué elegirnos" className="bg-salvia-claro">
        <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-6 sm:grid-cols-3 sm:px-6">
          {[
            { icono: HandHeart, texto: "Hecho a mano, pieza por pieza" },
            { icono: Gift, texto: "Con tarjeta escrita a mano, sin costo" },
            { icono: Truck, texto: `Delivery a todo ${negocio.ciudad}` },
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

      {primera && (
        <section
          className="mx-auto max-w-6xl px-4 pt-14 sm:px-6"
          aria-labelledby="destacada"
        >
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 id="destacada" className="text-3xl sm:text-4xl">
                {primera.nombre}
              </h2>
              <p className="mt-1 text-muted-foreground">
                {primera.descripcion}
              </p>
            </div>
            <Link
              href={`/catalogo?categoria=${primera.id}`}
              className="flex min-h-11 shrink-0 items-center font-bold text-primary underline-offset-4 hover:underline"
            >
              Ver todo
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {tarjetas.map(({ id, ...tarjeta }) => (
              <li key={id}>
                <TarjetaSeccion {...tarjeta} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {categoriasProximas.length > 0 && (
        <section
          aria-labelledby="pronto"
          className="mx-auto max-w-6xl px-4 pt-6 sm:px-6"
        >
          <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-input bg-card/60 p-5 lg:flex-row lg:items-center">
            <h2
              id="pronto"
              className="flex shrink-0 items-center gap-2 text-xl"
            >
              <Sparkles className="size-5 text-primary" aria-hidden="true" />
              Muy pronto
            </h2>
            <ul className="flex flex-wrap gap-2">
              {categoriasProximas.map((categoria) => (
                <li
                  key={categoria.id}
                  className="rounded-full bg-muted px-3 py-1 text-sm font-bold"
                >
                  {categoria.nombre}
                </li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground lg:ml-auto lg:max-w-[32ch]">
              ¿Quieres algo de esto ya? Escríbenos por {canalPrincipal.nombre} y
              lo tejemos por encargo.
            </p>
          </div>
        </section>
      )}

      <section
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6"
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
          <h2 className="text-3xl sm:text-4xl">Hecho con paciencia</h2>
          <p className="text-lg text-muted-foreground">
            Cada pieza se teje a mano cuando haces tu pedido. Una rosa, por
            ejemplo, lleva unas dos horas: los pétalos se tejen en una sola
            tira, se enrollan y se cosen uno por uno. Usamos hilo de algodón
            peinado, que no se deshilacha y mantiene el color.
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
