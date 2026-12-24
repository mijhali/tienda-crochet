import Link from "next/link";

import { Florcita } from "@/components/marca";
import { Button } from "@/components/ui/button";

export default function NoEncontrado() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-20 text-center">
      <Florcita className="size-16" />
      <h1 className="text-4xl">Esta página no existe</h1>
      <p className="text-lg text-muted-foreground">
        Puede que el producto ya no esté en el catálogo.
      </p>
      <Button asChild size="lg">
        <Link href="/catalogo">Ver el catálogo</Link>
      </Button>
    </div>
  );
}
