import type { ReactNode } from "react";

/**
 * Piezas sueltas de las ilustraciones: cada flor se dibuja dos veces, una con
 * su color y otra con un patrón de puntos en «v» que imita el tejido.
 */

export type Tono = { hilo: string; sombra: string };

export const VERDE: Tono = { hilo: "#86a776", sombra: "#587b4c" };
export const VERDE_CLARO: Tono = { hilo: "#a8c494", sombra: "#6f9160" };

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Multiplica las coordenadas de un trazo pensado para tamaño 1. */
function escalar(d: string, s: number) {
  return d.replace(/-?\d*\.?\d+/g, (n) => String(r1(Number(n) * s)));
}

/** Patrón del tejido. Va una vez dentro de cada `<svg>`. */
export function PatronTejido({ id }: { id: string }) {
  return (
    <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse">
      <path
        d="M1.5 2.5 L4.5 6.5 L7.5 2.5"
        fill="none"
        stroke="#2a1a14"
        strokeOpacity="0.17"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </pattern>
  );
}

function Tejido({
  tono,
  patron,
  trazo = 1.6,
  children,
}: {
  tono: Tono;
  patron: string;
  trazo?: number;
  children: ReactNode;
}) {
  return (
    <>
      <g
        fill={tono.hilo}
        stroke={tono.sombra}
        strokeWidth={trazo}
        strokeLinejoin="round"
      >
        {children}
      </g>
      <g fill={`url(#${patron})`} stroke="none">
        {children}
      </g>
    </>
  );
}

type PropsFlor = {
  x: number;
  y: number;
  s: number;
  tono: Tono;
  patron: string;
};

function alrededor(cantidad: number, desfase = 0) {
  return Array.from(
    { length: cantidad },
    (_, i) => (i * 360) / cantidad + desfase,
  );
}

export function Rosa({ x, y, s, tono, patron }: PropsFlor) {
  const vueltas = 4.6 * Math.PI;
  const puntos = Array.from({ length: 70 }, (_, i) => {
    const angulo = 0.5 + (i / 69) * vueltas;
    const radio = (s * 0.56 * angulo) / vueltas;
    return `${r1(Math.cos(angulo) * radio)} ${r1(Math.sin(angulo) * radio)}`;
  });
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})`}>
      <Tejido tono={tono} patron={patron}>
        {alrededor(7, 10).map((grados) => {
          const a = (grados * Math.PI) / 180;
          return (
            <circle
              key={grados}
              cx={r1(Math.cos(a) * s * 0.48)}
              cy={r1(Math.sin(a) * s * 0.48)}
              r={r1(s * 0.5)}
            />
          );
        })}
      </Tejido>
      <Tejido tono={tono} patron={patron}>
        <circle r={r1(s * 0.64)} />
      </Tejido>
      <path
        d={`M${puntos.join(" L")}`}
        fill="none"
        stroke={tono.sombra}
        strokeWidth={r1(Math.max(2, s * 0.07))}
        strokeLinecap="round"
      />
    </g>
  );
}

function Centro({
  s,
  color,
  borde,
}: {
  s: number;
  color: string;
  borde: string;
}) {
  /** [distancia al centro como fracción del radio, cantidad de puntos] */
  const anillos: [number, number][] = [
    [0.36, 6],
    [0.72, 11],
  ];
  return (
    <>
      <circle r={r1(s)} fill={color} stroke={borde} strokeWidth="1.5" />
      {anillos.flatMap(([distancia, cantidad]) =>
        alrededor(cantidad).map((grados) => {
          const a = (grados * Math.PI) / 180;
          return (
            <circle
              key={`${distancia}-${grados}`}
              cx={r1(Math.cos(a) * s * distancia)}
              cy={r1(Math.sin(a) * s * distancia)}
              r={r1(Math.max(1.2, s * 0.1))}
              fill={borde}
              opacity="0.55"
            />
          );
        }),
      )}
    </>
  );
}

export function Girasol({ x, y, s, tono, patron }: PropsFlor) {
  const petalo = (grados: number, largo: number) => (
    <ellipse
      key={`${grados}-${largo}`}
      cx="0"
      cy={r1(-s * (0.45 + largo / 2))}
      rx={r1(s * 0.19)}
      ry={r1((s * largo) / 2 + s * 0.08)}
      transform={`rotate(${r1(grados)})`}
    />
  );
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})`}>
      <Tejido tono={{ hilo: tono.sombra, sombra: tono.sombra }} patron={patron}>
        {alrededor(13, 360 / 26).map((g) => petalo(g, 0.5))}
      </Tejido>
      <Tejido tono={tono} patron={patron}>
        {alrededor(13).map((g) => petalo(g, 0.58))}
      </Tejido>
      <Centro s={s * 0.46} color="#7a4a2a" borde="#4a2c18" />
    </g>
  );
}

export function Margarita({ x, y, s, tono, patron }: PropsFlor) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})`}>
      <Tejido tono={tono} patron={patron}>
        {alrededor(12).map((grados) => (
          <ellipse
            key={grados}
            cx="0"
            cy={r1(-s * 0.56)}
            rx={r1(s * 0.17)}
            ry={r1(s * 0.4)}
            transform={`rotate(${r1(grados)})`}
          />
        ))}
      </Tejido>
      <Centro s={s * 0.3} color="#f2b632" borde="#c98d12" />
    </g>
  );
}

export function Tulipan({ x, y, s, tono, patron }: PropsFlor) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})`}>
      <Tejido tono={tono} patron={patron}>
        <path
          d={escalar(
            "M-0.62 -0.55 C-0.72 0.2 -0.42 0.68 0 0.68 C0.42 0.68 0.72 0.2 0.62 -0.55 L0.3 -0.12 L0 -0.66 L-0.3 -0.12 Z",
            s,
          )}
        />
      </Tejido>
      <path
        d={escalar("M-0.3 -0.12 C-0.26 0.32 0.26 0.32 0.3 -0.12", s)}
        fill="none"
        stroke={tono.sombra}
        strokeWidth={r1(Math.max(1.6, s * 0.05))}
        strokeLinecap="round"
      />
    </g>
  );
}

/** Ramita de lavanda: crece desde (x, y) hacia arriba con el ángulo dado. */
export function Lavanda({
  x,
  y,
  largo,
  angulo = 0,
  tono,
  patron,
}: {
  x: number;
  y: number;
  largo: number;
  angulo?: number;
  tono: Tono;
  patron: string;
}) {
  const brotes = Array.from({ length: 9 }, (_, i) => {
    const alto = -largo + i * largo * 0.06;
    const lado = i % 2 === 0 ? -1 : 1;
    return (
      <ellipse
        key={i}
        cx={r1(lado * 4.5)}
        cy={r1(alto)}
        rx="5"
        ry="7.5"
        transform={`rotate(${lado * 28} ${r1(lado * 4.5)} ${r1(alto)})`}
      />
    );
  });
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(angulo)})`}>
      <line
        x1="0"
        y1="0"
        x2="0"
        y2={r1(-largo)}
        stroke={VERDE.sombra}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Tejido tono={tono} patron={patron} trazo={1.2}>
        {brotes}
      </Tejido>
    </g>
  );
}

export function Suculenta({ x, y, s, tono, patron }: PropsFlor) {
  const hoja = "M0 0 C-0.32 -0.3 -0.24 -0.84 0 -1 C0.24 -0.84 0.32 -0.3 0 0 Z";
  const anillo = (cantidad: number, largo: number, desfase: number) =>
    alrededor(cantidad, desfase).map((grados) => (
      <path
        key={`${largo}-${grados}`}
        d={escalar(hoja, s * largo)}
        transform={`rotate(${r1(grados)})`}
      />
    ));
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(1 0.78)`}>
      <Tejido tono={VERDE} patron={patron}>
        {anillo(10, 1, 0)}
      </Tejido>
      <Tejido tono={VERDE_CLARO} patron={patron}>
        {anillo(8, 0.72, 22)}
      </Tejido>
      <Tejido tono={tono} patron={patron}>
        {anillo(5, 0.42, 10)}
      </Tejido>
    </g>
  );
}

/** Tallo curvo desde la flor hasta la base, con puntadas a lo largo. */
export function Tallo({
  desde,
  hasta,
  curva = 0,
  grosor = 6,
}: {
  desde: [number, number];
  hasta: [number, number];
  curva?: number;
  grosor?: number;
}) {
  const [x1, y1] = desde;
  const [x2, y2] = hasta;
  const d = `M${r1(x1)} ${r1(y1)} Q${r1((x1 + x2) / 2 + curva)} ${r1((y1 + y2) / 2)} ${r1(x2)} ${r1(y2)}`;
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={VERDE.hilo}
        strokeWidth={grosor}
        strokeLinecap="round"
      />
      <path
        d={d}
        fill="none"
        stroke={VERDE.sombra}
        strokeWidth={r1(grosor * 0.4)}
        strokeDasharray="2 5"
        strokeLinecap="round"
        opacity="0.7"
      />
    </>
  );
}

export function Hoja({
  x,
  y,
  largo,
  angulo,
  patron,
}: {
  x: number;
  y: number;
  largo: number;
  angulo: number;
  patron: string;
}) {
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(angulo)})`}>
      <Tejido tono={VERDE} patron={patron}>
        <path
          d={escalar(
            "M0 0 C0.35 -0.28 0.85 -0.24 1.15 0 C0.85 0.24 0.35 0.28 0 0 Z",
            largo,
          )}
        />
      </Tejido>
      <line
        x1="2"
        y1="0"
        x2={r1(largo * 0.95)}
        y2="0"
        stroke={VERDE.sombra}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </g>
  );
}
