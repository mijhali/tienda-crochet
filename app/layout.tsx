import type { Metadata, Viewport } from "next";
import { Fraunces, Nunito } from "next/font/google";

import { Cabecera } from "@/components/cabecera";
import { HidratarCarrito } from "@/components/carrito/hidratar-carrito";
import { PanelCarrito } from "@/components/carrito/panel-carrito";
import { Pie } from "@/components/pie";
import { negocio } from "@/data/negocio";
import { URL_SITIO } from "@/lib/sitio";

import "./globals.css";

const titulos = Fraunces({
  variable: "--fuente-titulos",
  subsets: ["latin"],
  axes: ["SOFT"],
});

const texto = Nunito({
  variable: "--fuente-texto",
  subsets: ["latin"],
});

const titulo = `${negocio.nombre} | ${negocio.rubro} en ${negocio.ciudad}`;

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: { default: titulo, template: `%s · ${negocio.nombre}` },
  description: negocio.descripcion,
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
  openGraph: {
    title: titulo,
    description: negocio.descripcion,
    siteName: negocio.nombre,
    locale: "es_PE",
    type: "website",
    url: "/",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf5ec",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-PE" className={`${titulos.variable} ${texto.variable}`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#contenido"
          className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Ir al contenido
        </a>
        <Cabecera />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Pie />
        <PanelCarrito />
        <HidratarCarrito />
      </body>
    </html>
  );
}
