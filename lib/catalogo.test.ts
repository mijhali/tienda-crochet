import assert from "node:assert/strict";
import { test } from "node:test";

import { categorias, productos } from "../data/productos.ts";
import { filtrar, leerFiltros, urlCatalogo } from "./catalogo.ts";

const leer = (texto: string) => leerFiltros(new URLSearchParams(texto));

test("cada producto usa una categoría y un tipo que existen", () => {
  for (const producto of productos) {
    const categoria = categorias.find((c) => c.id === producto.categoria);
    assert.ok(categoria, `${producto.slug}: categoría «${producto.categoria}»`);
    if (producto.tipo) {
      assert.ok(
        categoria.tipos?.some((t) => t.id === producto.tipo),
        `${producto.slug}: tipo «${producto.tipo}»`,
      );
    }
  }
});

test("lee los filtros válidos e ignora los demás", () => {
  assert.deepEqual(
    leer("categoria=flores&tipo=ramos&color=lila&precio=hasta-30"),
    {
      categoria: "flores",
      tipo: "ramos",
      color: "lila",
      precio: "hasta-30",
      orden: "destacados",
    },
  );
  assert.deepEqual(leer("categoria=zapatos&color=negro&orden=raro"), {
    orden: "destacados",
  });
  // Un tipo sin su categoría no se aplica.
  assert.deepEqual(leer("tipo=ramos"), { orden: "destacados" });
});

test("arma la dirección sin parámetros de más", () => {
  const filtros = leer("categoria=flores&tipo=ramos&orden=menor-precio");
  assert.equal(
    urlCatalogo(filtros),
    "/catalogo?categoria=flores&tipo=ramos&orden=menor-precio",
  );
  assert.equal(
    urlCatalogo(filtros, { categoria: "amigurumis" }),
    "/catalogo?categoria=amigurumis&orden=menor-precio",
  );
  assert.equal(
    urlCatalogo(filtros, { categoria: undefined, orden: "destacados" }),
    "/catalogo",
  );
});

test("filtra por categoría, tipo, color y precio", () => {
  const ramosLila = filtrar(
    productos,
    leer("categoria=flores&tipo=ramos&color=lila"),
  );
  assert.ok(ramosLila.length > 0);
  for (const p of ramosLila) {
    assert.equal(p.tipo, "ramos");
    assert.ok(p.colores.includes("lila"));
  }
  for (const p of filtrar(productos, leer("precio=hasta-30"))) {
    assert.ok(p.precio <= 30);
  }
});

test("ordena por precio y deja los destacados primero", () => {
  const precios = filtrar(productos, leer("orden=menor-precio")).map(
    (p) => p.precio,
  );
  assert.deepEqual(
    precios,
    [...precios].sort((a, b) => a - b),
  );
  const lista = filtrar(productos, leer(""));
  const primeroNoDestacado = lista.findIndex((p) => !p.destacado);
  assert.ok(lista.slice(primeroNoDestacado).every((p) => !p.destacado));
  assert.equal(lista.length, productos.length);
});
