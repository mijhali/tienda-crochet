import { ChevronLeft, Ruler, Sparkles, Wind } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { DatosEstructurados } from "@/components/datos-estructurados";
import { Ficha, FichaConColor } from "@/components/producto/ficha";
import { GrillaProductos } from "@/components/producto/tarjeta-producto";
import { nombreCategoria, productoPorSlug, productos } from "@/data/productos";
import { datosProducto } from "@/lib/datos-estructurados";
import { formatearPrecio } from "@/lib/precio";

export function generateStaticParams() {
  return productos.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/producto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const producto = productoPorSlug(slug);
  if (!producto) return { title: "Producto no encontrado" };
  const descripcion = `${producto.resumen} ${formatearPrecio(producto.precio)}. Se teje a crochet por encargo.`;
  const ruta = `/producto/${producto.slug}`;
  return {
    title: producto.nombre,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: { title: producto.nombre, description: descripcion, url: ruta },
  };
}

export default function PaginaProducto({
  params,
}: PageProps<"/producto/[slug]">) {
  // Los productos se generan al compilar; el Suspense solo se ve si alguien
  // entra a una dirección que no está en el catálogo.
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      {params.then(({ slug }) => (
        <Detalle slug={slug} />
      ))}
    </Suspense>
  );
}

function Detalle({ slug }: { slug: string }) {
  const producto = productoPorSlug(slug);
  if (!producto) notFound();

  const relacionados = productos
    .filter((p) => p.categoria === producto.categoria && p.slug !== slug)
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-4 pb-4 sm:px-6">
      <DatosEstructurados datos={datosProducto(producto)} />
      <nav aria-label="Ruta" className="mb-2 text-sm">
        <Link
          href={`/catalogo?categoria=${producto.categoria}`}
          className="inline-flex min-h-11 items-center gap-1 text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          {nombreCategoria(producto.categoria)}
        </Link>
      </nav>

      <Suspense fallback={<Ficha producto={producto} />}>
        <FichaConColor producto={producto} />
      </Suspense>

      <section
        aria-labelledby="detalles"
        className="mt-12 grid gap-6 rounded-3xl bg-card p-6 shadow-xs sm:p-8 md:grid-cols-[1.4fr_1fr]"
      >
        <div className="flex flex-col gap-3">
          <h2 id="detalles" className="text-2xl sm:text-3xl">
            Detalles
          </h2>
          <p className="text-lg">{producto.descripcion}</p>
        </div>
        <ul className="flex flex-col gap-4">
          <li className="flex gap-3">
            <Ruler
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>
              <strong className="block">Medidas</strong>
              {producto.medidas}
            </span>
          </li>
          <li className="flex gap-3">
            <Sparkles
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>
              <strong className="block">Material</strong>
              Hilo de algodón peinado y tallo de alambre forrado.
            </span>
          </li>
          <li className="flex gap-3">
            <Wind
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <span>
              <strong className="block">Cuidados</strong>
              No necesita agua. Quítale el polvo con aire frío de secadora.
            </span>
          </li>
        </ul>
      </section>

      {relacionados.length > 0 && (
        <section aria-labelledby="relacionados" className="mt-14">
          <h2 id="relacionados" className="mb-6 text-2xl sm:text-3xl">
            También te puede gustar
          </h2>
          <GrillaProductos productos={relacionados} />
        </section>
      )}
    </div>
  );
}
