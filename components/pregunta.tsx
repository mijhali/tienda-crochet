import { ChevronDown } from "lucide-react";

/** Pregunta que se abre al tocarla; funciona sin JavaScript. */
export function Pregunta({
  pregunta,
  respuesta,
}: {
  pregunta: string;
  respuesta: string;
}) {
  return (
    <details className="group rounded-2xl border bg-card">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-bold [&::-webkit-details-marker]:hidden">
        {pregunta}
        <ChevronDown
          className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          aria-hidden="true"
        />
      </summary>
      <p className="px-4 pb-4 text-muted-foreground">{respuesta}</p>
    </details>
  );
}
