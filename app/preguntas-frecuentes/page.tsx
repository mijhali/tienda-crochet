import type { Metadata } from "next";

import { DatosEstructurados } from "@/components/datos-estructurados";
import { Pregunta } from "@/components/pregunta";
import { Button } from "@/components/ui/button";
import { gruposPreguntas } from "@/data/preguntas";
import { datosPreguntas } from "@/lib/datos-estructurados";
import { canalPrincipal } from "@/lib/canales";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Tiempos de tejido, envíos en Lima y a provincias, personalización, pagos y cuidados de los tejidos a crochet.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

export default function PaginaPreguntas() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-6">
      <DatosEstructurados datos={datosPreguntas} />
      <h1 className="text-4xl sm:text-5xl">Preguntas frecuentes</h1>
      <p className="mt-2 mb-8 text-lg text-muted-foreground">
        Sobre envíos, tiempos de tejido y cómo cuidar tus tejidos.
      </p>
      <div className="flex flex-col gap-10">
        {gruposPreguntas.map((grupo) => (
          <section key={grupo.titulo} aria-label={grupo.titulo}>
            <h2 className="mb-3 text-2xl">{grupo.titulo}</h2>
            <div className="flex flex-col gap-2">
              {grupo.preguntas.map((p) => (
                <Pregunta key={p.pregunta} {...p} />
              ))}
            </div>
          </section>
        ))}
      </div>
      <div className="mt-12 flex flex-col items-center gap-3 rounded-3xl bg-salvia-claro p-8 text-center">
        <h2 className="text-2xl">¿Tienes otra pregunta?</h2>
        <Button asChild size="lg">
          <a
            href={canalPrincipal.chat()}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escríbenos por {canalPrincipal.nombre}
          </a>
        </Button>
      </div>
    </div>
  );
}
