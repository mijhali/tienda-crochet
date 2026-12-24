import { productoPorSlug } from "@/data/productos";
import { imagenOg, TAMANO_OG } from "@/lib/imagen-og";

// Imagen que se ve al compartir la tienda. Se genera al compilar.
export const alt =
  "Ramo de flores tejidas a crochet con rosas, tulipanes y margaritas";
export const size = TAMANO_OG;
export const contentType = "image/png";

export default function Image() {
  return imagenOg({
    titulo: "Flores que no se marchitan",
    detalle:
      "Ramos, flores y regalos tejidos a mano en Lima. Pide por WhatsApp.",
    producto: productoPorSlug("ramo-primavera")!,
  });
}
