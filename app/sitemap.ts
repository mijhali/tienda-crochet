import type { MetadataRoute } from "next";

import { productos } from "@/data/productos";
import { URL_SITIO } from "@/lib/sitio";

const RUTAS = ["/", "/catalogo", "/sobre-mi", "/preguntas-frecuentes"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...RUTAS,
    ...productos.map((producto) => `/producto/${producto.slug}`),
  ].map((ruta) => ({ url: new URL(ruta, URL_SITIO).href }));
}
