import assert from "node:assert/strict";
import test from "node:test";

import { canalesDe } from "./canales.ts";

const apagados = { instagram: "", whatsapp: "", facebook: "" };

test("solo Instagram: el pedido se copia y se abre el chat de ig.me", () => {
  const [canal, ...otros] = canalesDe({
    ...apagados,
    instagram: "@miinos.crochet",
  });
  assert.equal(otros.length, 0);
  assert.equal(canal.nombre, "Instagram");
  assert.equal(canal.chat("hola"), "https://ig.me/m/miinos.crochet");
  assert.equal(canal.perfil, "https://www.instagram.com/miinos.crochet");
  assert.equal(canal.copiarMensaje, true);
});

test("WhatsApp con número recibe el mensaje escrito y no se copia", () => {
  const [canal] = canalesDe({ ...apagados, whatsapp: "+51 987 654 321" });
  assert.equal(canal.id, "whatsapp");
  assert.equal(
    canal.chat("Hola, ¿hay rosas?"),
    "https://wa.me/51987654321?text=Hola%2C%20%C2%BFhay%20rosas%3F",
  );
  assert.equal(canal.copiarMensaje, false);
});

test("los canales siguen el orden de la configuración y Facebook usa m.me", () => {
  const lista = canalesDe({
    facebook: "miinoscrochet",
    instagram: "miinos.crochet",
    whatsapp: "",
  });
  assert.deepEqual(
    lista.map((canal) => canal.id),
    ["facebook", "instagram"],
  );
  assert.equal(lista[0].chat(), "https://m.me/miinoscrochet");
});

test("sin usuario ni número no hay canales", () => {
  assert.deepEqual(canalesDe({ ...apagados, whatsapp: "  " }), []);
});
