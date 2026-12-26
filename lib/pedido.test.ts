import assert from "node:assert/strict";
import { test } from "node:test";

import {
  diasDeTejido,
  idLinea,
  mensajePedido,
  sumarDiasHabiles,
  totales,
  type LineaCarrito,
} from "./pedido.ts";

const ramo: LineaCarrito = {
  id: idLinea("ramo-6-rosas", "rojo", "Feliz aniversario"),
  slug: "ramo-6-rosas",
  nombre: "Ramo de 6 rosas",
  precio: 95,
  color: "rojo",
  cantidad: 1,
  diasTejido: 5,
  tarjeta: "Feliz aniversario",
};

const margaritas: LineaCarrito = {
  id: idLinea("margarita", "blanco"),
  slug: "margarita",
  nombre: "Margarita",
  precio: 12,
  color: "blanco",
  cantidad: 3,
  diasTejido: 1,
  nota: "Con centro naranja",
};

test("la misma personalización da la misma línea", () => {
  assert.equal(
    idLinea("rosa", "rojo", " Hola ", ""),
    idLinea("rosa", "rojo", "Hola"),
  );
  assert.notEqual(idLinea("rosa", "rojo"), idLinea("rosa", "blanco"));
});

test("suma unidades y precio", () => {
  assert.deepEqual(totales([ramo, margaritas]), { unidades: 4, subtotal: 131 });
  assert.deepEqual(totales([]), { unidades: 0, subtotal: 0 });
});

test("el plazo es el del producto que más tarda, más un día cada 5 unidades", () => {
  assert.equal(diasDeTejido([]), 0);
  assert.equal(diasDeTejido([ramo, margaritas]), 5);
  assert.equal(diasDeTejido([{ ...margaritas, cantidad: 11 }]), 3);
});

test("los días hábiles se saltan el fin de semana", () => {
  // 2026-12-24 es jueves.
  assert.equal(sumarDiasHabiles("2026-12-24", 1), "2026-12-25");
  assert.equal(sumarDiasHabiles("2026-12-24", 2), "2026-12-28");
  assert.equal(sumarDiasHabiles("2026-12-24", 0), "2026-12-24");
});

test("el mensaje de WhatsApp lleva productos, tarjeta, total y datos", () => {
  const mensaje = mensajePedido("Miinos Crochet", [ramo, margaritas], {
    nombre: " Ana ",
    entrega: "delivery",
    lugar: "Miraflores",
    fecha: "2027-01-15",
    comentario: "",
  });
  assert.equal(
    mensaje,
    [
      "Hola, Miinos Crochet. Quiero hacer este pedido:",
      "",
      "1. 1 × Ramo de 6 rosas (rojo): S/\u00a095",
      "   Tarjeta: «Feliz aniversario»",
      "2. 3 × Margarita (blanco): S/\u00a036",
      "   Personalización: Con centro naranja",
      "",
      "Total de productos: S/\u00a0131",
      "El envío se confirma según el lugar.",
      "",
      "Nombre: Ana",
      "Entrega: Delivery en Lima, Miraflores",
      "Lo necesito para: viernes, 15 de enero",
    ].join("\n"),
  );
});
