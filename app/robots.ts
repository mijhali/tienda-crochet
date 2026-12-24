import type { MetadataRoute } from "next";

import { URL_SITIO } from "@/lib/sitio";

export default function robots(): MetadataRoute.Robots {
  return {
    // El carrito es de cada visitante: no tiene sentido en los buscadores.
    rules: { userAgent: "*", allow: "/", disallow: "/carrito" },
    sitemap: new URL("/sitemap.xml", URL_SITIO).href,
  };
}
