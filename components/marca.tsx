import Link from "next/link";

import { negocio } from "@/data/negocio";
import { cn } from "@/lib/utils";

/** Florcita del logo: la misma figura que el ícono de la pestaña. */
export function Florcita({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      {[0, 72, 144, 216, 288].map((grados) => (
        <ellipse
          key={grados}
          cx="16"
          cy="8.5"
          rx="5.2"
          ry="7"
          fill="#e58fa2"
          stroke="#a94b60"
          strokeWidth="1.4"
          transform={`rotate(${grados} 16 16)`}
        />
      ))}
      <circle
        cx="16"
        cy="16"
        r="4.6"
        fill="#f2b632"
        stroke="#c98d12"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function Marca({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex min-h-11 items-center gap-2", className)}
      aria-label={`${negocio.nombre}, ir al inicio`}
    >
      <Florcita className="size-8 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-2xl font-semibold">
          {negocio.nombre}
        </span>
        <span className="text-[0.7rem] font-semibold tracking-wide text-muted-foreground uppercase">
          tejidos a crochet
        </span>
      </span>
    </Link>
  );
}
