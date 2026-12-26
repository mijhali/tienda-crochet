import { negocio } from "@/data/negocio";
import { gruposPreguntas } from "@/data/preguntas";
import {
  colores,
  nombreCategoria,
  productos,
  type Producto,
} from "@/data/productos";
import { canales } from "@/lib/canales";
import { URL_SITIO } from "@/lib/sitio";

const absoluta = (ruta: string) => new URL(ruta, URL_SITIO).href;

const precios = productos.map((producto) => producto.precio);

/** Ficha de la tienda para Google (https://schema.org/Store). */
export const tienda = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": absoluta("/#tienda"),
  name: negocio.nombre,
  description: negocio.descripcion,
  url: absoluta("/"),
  image: absoluta("/opengraph-image"),
  sameAs: canales
    .filter((canal) => canal.id !== "whatsapp")
    .map((canal) => canal.perfil),
  ...(negocio.canales.whatsapp
    ? { telephone: `+${negocio.canales.whatsapp.replace(/\D/g, "")}` }
    : {}),
  priceRange: `S/ ${Math.min(...precios)} - S/ ${Math.max(...precios)}`,
  currenciesAccepted: "PEN",
  areaServed: { "@type": "City", name: negocio.ciudad },
  address: {
    "@type": "PostalAddress",
    addressLocality: negocio.ciudad,
    addressCountry: "PE",
  },
};

/** Ficha de un producto (https://schema.org/Product). */
export function datosProducto(producto: Producto) {
  const url = absoluta(`/producto/${producto.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: producto.nombre,
    description: producto.descripcion,
    url,
    image: producto.fotos?.length
      ? producto.fotos.map(absoluta)
      : absoluta(`/producto/${producto.slug}/opengraph-image`),
    category: nombreCategoria(producto.categoria),
    material: "Hilo de algodón",
    color: producto.colores.map((color) => colores[color].nombre).join(", "),
    brand: { "@type": "Brand", name: negocio.nombre },
    offers: {
      "@type": "Offer",
      url,
      price: producto.precio,
      priceCurrency: "PEN",
      // Se teje por encargo.
      availability: "https://schema.org/MadeToOrder",
      seller: { "@id": absoluta("/#tienda") },
    },
  };
}

/** Preguntas frecuentes (https://schema.org/FAQPage). */
export const datosPreguntas = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: gruposPreguntas.flatMap(({ preguntas }) =>
    preguntas.map(({ pregunta, respuesta }) => ({
      "@type": "Question",
      name: pregunta,
      acceptedAnswer: { "@type": "Answer", text: respuesta },
    })),
  ),
};
