import { ImageResponse } from "next/og";
import {
  cloneElement,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";

import { IlustracionProducto } from "@/components/ilustracion/ilustracion-producto";
import { negocio } from "@/data/negocio";
import type { Producto } from "@/data/productos";

export const TAMANO_OG = { width: 1200, height: 630 };

const CREMA = "#fbf5ec";
const CACAO = "#4a3530";
const ROSA = "#a94b60";

/**
 * Satori (el motor de ImageResponse) solo acepta etiquetas SVG simples:
 * esto ejecuta los componentes de la ilustración y deja solo etiquetas.
 */
function aplanar(nodo: ReactNode): ReactNode[] {
  if (Array.isArray(nodo)) return nodo.flatMap(aplanar);
  if (!isValidElement(nodo))
    return nodo == null || nodo === false ? [] : [nodo];
  const elemento = nodo as ReactElement<{ children?: ReactNode }>;
  const { type, props } = elemento;
  if (type === Fragment) return aplanar(props.children);
  if (typeof type === "function") {
    return aplanar((type as (p: typeof props) => ReactNode)(props));
  }
  const hijos = aplanar(props.children);
  return [
    hijos.length ? cloneElement(elemento, undefined, ...hijos) : elemento,
  ];
}

/** Imagen para compartir en WhatsApp y redes: texto a la izquierda, producto a la derecha. */
export function imagenOg({
  titulo,
  detalle,
  producto,
}: {
  titulo: string;
  detalle: string;
  producto: Producto;
}) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        backgroundColor: CREMA,
        color: CACAO,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: 570,
          padding: "0 56px 0 72px",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: ROSA,
            fontWeight: 700,
          }}
        >
          {negocio.nombre} · tejido a mano en {negocio.ciudad}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            lineHeight: 1.05,
            fontWeight: 700,
          }}
        >
          {titulo}
        </div>
        <div style={{ display: "flex", fontSize: 32, lineHeight: 1.3 }}>
          {detalle}
        </div>
      </div>
      <div style={{ display: "flex", width: 630, height: 630 }}>
        {aplanar(<IlustracionProducto producto={producto} />).map((svg) =>
          // Satori necesita medidas explícitas en el <svg>.
          isValidElement(svg)
            ? cloneElement(svg, { width: 630, height: 630 } as object)
            : svg,
        )}
      </div>
    </div>,
    TAMANO_OG,
  );
}
