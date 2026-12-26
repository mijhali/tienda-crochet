import { productoPorSlug } from "@/data/productos";
import { canalPrincipal } from "@/lib/canales";
import { imagenOg, TAMANO_OG } from "@/lib/imagen-og";

// Imagen que se ve al compartir la tienda. Se genera al compilar.
export const alt = "Ramo tejido a crochet con rosas, tulipanes y margaritas";
export const size = TAMANO_OG;
export const contentType = "image/png";

export default function Image() {
  return imagenOg({
    titulo: "Tejidos a crochet, punto por punto",
    detalle: `Flores, ramos y regalos tejidos a mano en Lima. Pide por ${canalPrincipal.nombre}.`,
    producto: productoPorSlug("ramo-primavera")!,
  });
}
