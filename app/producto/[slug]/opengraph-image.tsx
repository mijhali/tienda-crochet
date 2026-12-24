import { productoPorSlug, productos } from "@/data/productos";
import { imagenOg, TAMANO_OG } from "@/lib/imagen-og";
import { formatearPrecio } from "@/lib/precio";

export const alt = "Flor tejida a crochet";
export const size = TAMANO_OG;
export const contentType = "image/png";

export function generateStaticParams() {
  return productos.map(({ slug }) => ({ slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const producto = productoPorSlug(slug) ?? productos[0];
  return imagenOg({
    titulo: producto.nombre,
    detalle: `${formatearPrecio(producto.precio)} · ${producto.resumen}`,
    producto,
  });
}
