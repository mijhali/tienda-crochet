import type { ReactNode } from "react";

import {
  colores,
  type ColorId,
  type Producto,
  type TipoFlor,
} from "@/data/productos";

import {
  Girasol,
  Hoja,
  Lavanda,
  Margarita,
  PatronTejido,
  Rosa,
  Suculenta,
  Tallo,
  Tulipan,
  type Tono,
} from "./flores";

/** Color de cada flor que no es la que se elige en la ficha. */
const COLOR_NATURAL: Record<TipoFlor, ColorId> = {
  rosa: "rojo",
  girasol: "amarillo",
  tulipan: "durazno",
  margarita: "blanco",
  lavanda: "lila",
  suculenta: "rosado",
};

type Punto = [number, number];

function Flor({
  tipo,
  en,
  s,
  tono,
  patron,
}: {
  tipo: TipoFlor;
  en: Punto;
  s: number;
  tono: Tono;
  patron: string;
}) {
  const [x, y] = en;
  const props = { x, y, tono, patron };
  switch (tipo) {
    case "rosa":
      return <Rosa {...props} s={s} />;
    case "girasol":
      return <Girasol {...props} s={s * 0.95} />;
    case "tulipan":
      return <Tulipan {...props} s={s} />;
    case "margarita":
      return <Margarita {...props} s={s * 0.82} />;
    case "suculenta":
      return <Suculenta {...props} s={s} />;
    case "lavanda":
      return null;
  }
}

/** Posiciones de un ramo, de la más alta a la más baja. */
const POSICIONES_RAMO: Punto[] = [
  [200, 112],
  [142, 146],
  [258, 146],
  [171, 196],
  [229, 196],
  [110, 204],
  [290, 204],
];

type Composicion = { dibujo: ReactNode; foco: Punto };

function componer(
  producto: Producto,
  color: ColorId,
  patron: string,
): Composicion {
  if (!producto.ilustracion) {
    return {
      foco: [200, 210],
      dibujo: <Ovillo tono={colores[color]} patron={patron} />,
    };
  }
  const { presentacion, flores } = producto.ilustracion;
  // Las flores del mismo tipo que la primera llevan el color elegido.
  const tonoDe = (tipo: TipoFlor) =>
    colores[tipo === flores[0] ? color : COLOR_NATURAL[tipo]];

  if (presentacion === "suelta") {
    const tipo = flores[0];
    const cabeza: Punto = [200, 132];
    return {
      foco: cabeza,
      dibujo: (
        <>
          <Tallo desde={[200, 170]} hasta={[206, 378]} curva={-22} grosor={8} />
          <Hoja x={196} y={268} largo={70} angulo={-28} patron={patron} />
          <Hoja x={198} y={318} largo={58} angulo={205} patron={patron} />
          <Flor
            tipo={tipo}
            en={cabeza}
            s={64}
            tono={tonoDe(tipo)}
            patron={patron}
          />
        </>
      ),
    };
  }

  if (presentacion === "ramo") {
    const base: Punto = [200, 318];
    const lugares = flores.map((tipo, i) => ({
      tipo,
      en: POSICIONES_RAMO[i % POSICIONES_RAMO.length],
    }));
    return {
      foco: POSICIONES_RAMO[0],
      dibujo: (
        <>
          {/* papel de atrás */}
          <path d="M92 168 L308 168 L226 386 L174 386 Z" fill="#d6ae86" />
          <path d="M92 168 L200 150 L308 168" fill="#c99d73" />
          {lugares.map(({ en }, i) => (
            <Tallo
              key={i}
              desde={en}
              hasta={base}
              curva={(en[0] - 200) * 0.2}
            />
          ))}
          <Hoja x={200} y={258} largo={78} angulo={-150} patron={patron} />
          <Hoja x={200} y={258} largo={78} angulo={-32} patron={patron} />
          {lugares.map(({ tipo, en }, i) =>
            tipo === "lavanda" ? (
              <Lavanda
                key={i}
                x={base[0]}
                y={base[1]}
                largo={Math.hypot(en[0] - base[0], en[1] - base[1]) + 20}
                angulo={
                  (Math.atan2(en[0] - base[0], base[1] - en[1]) * 180) / Math.PI
                }
                tono={tonoDe(tipo)}
                patron={patron}
              />
            ) : null,
          )}
          {lugares.map(({ tipo, en }, i) =>
            tipo === "lavanda" ? null : (
              <Flor
                key={i}
                tipo={tipo}
                en={en}
                s={tipo === "rosa" ? 40 : 42}
                tono={tonoDe(tipo)}
                patron={patron}
              />
            ),
          )}
          {/* papel de adelante y lazo */}
          <path d="M118 238 L282 238 L224 390 L176 390 Z" fill="#e7c49d" />
          <path
            d="M118 238 L200 262 L282 238"
            fill="none"
            stroke="#c99d73"
            strokeWidth="2"
          />
          <path d="M200 262 L200 390" stroke="#d6ae86" strokeWidth="2" />
          <rect x="166" y="304" width="68" height="16" rx="4" fill="#b4566a" />
          <ellipse
            cx="178"
            cy="306"
            rx="20"
            ry="11"
            fill="#c8687c"
            transform="rotate(-18 178 306)"
          />
          <ellipse
            cx="222"
            cy="306"
            rx="20"
            ry="11"
            fill="#c8687c"
            transform="rotate(18 222 306)"
          />
          <path
            d="M196 314 L184 350 M204 314 L218 348"
            stroke="#b4566a"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="200" cy="311" r="8" fill="#a44a5d" />
        </>
      ),
    };
  }

  if (presentacion === "maceta") {
    const tipo = flores[0];
    const maceta = (
      <>
        <path d="M136 292 L264 292 L248 380 L152 380 Z" fill="#c8714a" />
        <path
          d="M150 300 L166 380"
          stroke="#a9583a"
          strokeWidth="3"
          opacity="0.5"
        />
        <rect x="124" y="270" width="152" height="26" rx="6" fill="#d6835b" />
        {flores.length > 1 &&
          [168, 200, 232].map((x) => (
            <circle
              key={x}
              cx={x}
              cy={336}
              r="7"
              fill="#fbf6ee"
              opacity="0.85"
            />
          ))}
      </>
    );
    if (tipo === "suculenta") {
      return {
        foco: [200, 240],
        dibujo: (
          <>
            <ellipse cx="200" cy="272" rx="70" ry="10" fill="#5a3d2b" />
            <Flor
              tipo="suculenta"
              en={[200, 246]}
              s={74}
              tono={tonoDe(tipo)}
              patron={patron}
            />
            {maceta}
          </>
        ),
      };
    }
    const cabezas: Punto[] = [
      [146, 154],
      [200, 118],
      [254, 154],
    ];
    return {
      foco: cabezas[1],
      dibujo: (
        <>
          {cabezas.map((en, i) => (
            <Tallo
              key={i}
              desde={en}
              hasta={[200, 282]}
              curva={(en[0] - 200) * 0.3}
            />
          ))}
          <Hoja x={200} y={262} largo={64} angulo={-150} patron={patron} />
          <Hoja x={200} y={262} largo={64} angulo={-30} patron={patron} />
          {cabezas.map((en, i) => (
            <Flor
              key={i}
              tipo={tipo}
              en={en}
              s={40}
              tono={tonoDe(tipo)}
              patron={patron}
            />
          ))}
          {maceta}
        </>
      ),
    };
  }

  if (presentacion === "caja") {
    const muchas = flores.length > 2;
    const lugares: Punto[] = muchas
      ? [
          [200, 208],
          [152, 222],
          [248, 222],
          [174, 252],
          [226, 252],
        ]
      : [
          [172, 228],
          [234, 232],
        ];
    const caja = muchas ? "#4d3138" : "#d6ae86";
    const borde = muchas ? "#3a2329" : "#b98f68";
    return {
      foco: lugares[0],
      dibujo: (
        <>
          <ellipse cx="200" cy="244" rx="96" ry="26" fill={borde} />
          {flores.map((tipo, i) => (
            <Flor
              key={i}
              tipo={tipo}
              en={lugares[i % lugares.length]}
              s={muchas ? 36 : 44}
              tono={tonoDe(tipo)}
              patron={patron}
            />
          ))}
          <path
            d="M104 244 L104 356 A96 26 0 0 0 296 356 L296 244 A96 26 0 0 1 104 244 Z"
            fill={caja}
          />
          <path
            d="M104 300 A96 26 0 0 0 296 300 L296 318 A96 26 0 0 1 104 318 Z"
            fill={muchas ? "#e3b4ad" : "#b4566a"}
          />
        </>
      ),
    };
  }

  // llavero
  const tipo = flores[0];
  return {
    foco: [200, 236],
    dibujo: (
      <>
        <circle
          cx="200"
          cy="92"
          r="40"
          fill="none"
          stroke="#b9b2a6"
          strokeWidth="8"
        />
        <circle
          cx="200"
          cy="92"
          r="40"
          fill="none"
          stroke="#e6e0d6"
          strokeWidth="2"
        />
        <ellipse
          cx="200"
          cy="146"
          rx="7"
          ry="11"
          fill="none"
          stroke="#b9b2a6"
          strokeWidth="4"
        />
        <ellipse
          cx="200"
          cy="166"
          rx="7"
          ry="11"
          fill="none"
          stroke="#b9b2a6"
          strokeWidth="4"
        />
        <Flor
          tipo={tipo}
          en={[200, 236]}
          s={84}
          tono={tonoDe(tipo)}
          patron={patron}
        />
      </>
    ),
  };
}

/**
 * Ovillo con su aguja: se muestra para productos que no son flores
 * mientras no tengan fotos.
 */
function Ovillo({ tono, patron }: { tono: Tono; patron: string }) {
  const vueltas = [-50, -25, 0, 25, 50, 75];
  return (
    <>
      <circle
        cx="200"
        cy="215"
        r="118"
        fill={tono.hilo}
        stroke={tono.sombra}
        strokeWidth="3"
      />
      <circle cx="200" cy="215" r="118" fill={`url(#${patron})`} />
      {vueltas.map((desplazamiento) => (
        <ellipse
          key={desplazamiento}
          cx={200 + desplazamiento * 0.35}
          cy="215"
          rx={Math.round(Math.sqrt(118 ** 2 - desplazamiento ** 2) * 0.42)}
          ry={Math.round(Math.sqrt(118 ** 2 - desplazamiento ** 2))}
          fill="none"
          stroke={tono.sombra}
          strokeWidth="3"
          opacity="0.55"
          transform={`rotate(-28 200 215)`}
        />
      ))}
      <path
        d="M300 270 C340 300 330 350 280 360 C240 368 230 390 250 396"
        fill="none"
        stroke={tono.sombra}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="110"
        y1="88"
        x2="300"
        y2="310"
        stroke="#b9875a"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M104 80 q-6 -8 2 -14 q8 -2 10 6"
        fill="none"
        stroke="#b9875a"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </>
  );
}

/** Las tres «fotos» de cada producto: completa, de cerca y en otro fondo. */
const VISTAS = [
  { fondo: "#f6ebdd", circulo: "#efd8c3", detalle: "" },
  { fondo: "#f3e4d8", circulo: "#ead2c2", detalle: "de cerca" },
  { fondo: "#e8efe1", circulo: "#d5e3cc", detalle: "sobre fondo verde" },
] as const;

export const CANTIDAD_VISTAS = VISTAS.length;

export function IlustracionProducto({
  producto,
  color = producto.colores[0],
  vista = 0,
  className,
}: {
  producto: Producto;
  color?: ColorId;
  vista?: number;
  className?: string;
}) {
  const patron = `tejido-${producto.slug}-${vista}`;
  const { dibujo, foco } = componer(producto, color, patron);
  const { fondo, circulo, detalle } = VISTAS[vista % VISTAS.length];
  const cerca = vista === 1;
  const caja = cerca
    ? `${foco[0] - 105} ${foco[1] - 105} 210 210`
    : "0 0 400 400";
  const texto = [
    `Ilustración de ${producto.nombre.toLowerCase()} a crochet en color ${colores[color].nombre.toLowerCase()}`,
    detalle,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <svg
      viewBox={caja}
      role="img"
      aria-label={texto}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <PatronTejido id={patron} />
      </defs>
      <rect x="-400" y="-400" width="1200" height="1200" fill={fondo} />
      <circle cx="200" cy="200" r="150" fill={circulo} />
      <ellipse cx="200" cy="386" rx="96" ry="9" fill="#4a3530" opacity="0.08" />
      <g
        transform={
          vista === 2 ? "rotate(-6 200 220) translate(0 6)" : undefined
        }
      >
        {dibujo}
      </g>
    </svg>
  );
}
