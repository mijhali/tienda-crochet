import Image from "next/image";

import { IlustracionProducto } from "@/components/ilustracion/ilustracion-producto";
import type { ColorId, Producto } from "@/data/productos";
import { cn } from "@/lib/utils";

/**
 * Muestra la foto real si el producto la tiene en `fotos`; si no, la
 * ilustración con el color elegido.
 */
export function FotoProducto({
  producto,
  color,
  vista = 0,
  tamanos = "(min-width: 768px) 33vw, 50vw",
  prioridad = false,
  className,
}: {
  producto: Producto;
  color?: ColorId;
  vista?: number;
  tamanos?: string;
  prioridad?: boolean;
  className?: string;
}) {
  const foto = producto.fotos?.[vista];
  if (foto) {
    return (
      <span className={cn("relative block size-full", className)}>
        <Image
          src={foto}
          alt={`${producto.nombre}, foto ${vista + 1}`}
          fill
          sizes={tamanos}
          className="object-cover"
          {...(prioridad && { loading: "eager", fetchPriority: "high" })}
        />
      </span>
    );
  }
  return (
    <IlustracionProducto
      producto={producto}
      color={color}
      vista={vista}
      className={cn("block size-full", className)}
    />
  );
}
