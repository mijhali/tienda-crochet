# Miinos Crochet

Tienda web de productos tejidos a crochet. Empieza con flores (ramos, flores sueltas, arreglos y detalles) y está pensada para sumar amigurumis, accesorios, ropa o decoración sin tocar el código. Quien compra elige el color, escribe el mensaje de la tarjeta y envía el pedido completo por Instagram ([@miinos.crochet](https://www.instagram.com/miinos.crochet)).

**Tienda en vivo:** https://miinos-crochet.vercel.app

> Los productos y los precios son de ejemplo: la tienda los muestra como «precios referenciales» hasta que pongas los definitivos en `data/`.

![Inicio en escritorio, con un ramo tejido y el botón para ver el catálogo](docs/capturas/escritorio-inicio.jpg)

![Catálogo con la categoría Flores, sus tipos y las categorías que vienen pronto](docs/capturas/escritorio-catalogo.jpg)

![Ficha de un ramo con selector de color, mensaje para la tarjeta y personalización](docs/capturas/escritorio-producto.jpg)

<p>
  <img src="docs/capturas/celular-inicio.jpg" alt="Inicio en celular" width="280">
  <img src="docs/capturas/celular-pedido.jpg" alt="Pedido en celular, con un ramo de rosas y los datos de entrega" width="280">
</p>

## Funcionalidades

- **Categorías desde los datos:** cada categoría puede tener tipos (por ejemplo, Flores → Ramos, Flores sueltas…). Las que aún no tienen productos aparecen como «Muy pronto»
- **Inicio** con la categoría destacada, productos más pedidos y cómo pedir
- **Catálogo** con filtros por categoría, tipo, color, precio y orden. Los filtros quedan en la dirección, así que se pueden compartir
- **Ficha de producto** con tres vistas, colores, cantidad, mensaje para la tarjeta, nota para personalizarlo, y material y cuidados según la categoría
- **Carrito** que se guarda en el navegador, también entre pestañas, y un panel lateral que se abre al agregar
- **Pedido por Instagram:** el pedido se copia con cada producto, su color, tarjeta, total, entrega y fecha, y se abre el chat de la tienda para pegarlo. Si el navegador no deja copiar, el texto aparece en un cuadro para copiarlo a mano. WhatsApp y Facebook están listos para encenderse
- **Plazo de tejido:** calcula los días hábiles del pedido y avisa si la fecha pedida es muy cercana
- **Sobre mí y cómo se teje una flor**, y **preguntas frecuentes** de envíos, tiempos, pagos y cuidados
- **SEO:** título y descripción por página, fichas de tienda, producto y preguntas para Google (schema.org), imagen para compartir por producto, sitemap y robots
- **Pensada primero para el celular**, accesible con teclado y lector de pantalla

Mientras no haya fotos, las flores se muestran con una ilustración en SVG que cambia según el color elegido. Los demás productos sin foto muestran un ovillo.

## Tecnologías

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui y Zustand para el carrito.

## Cómo correrlo en local

Necesitas Node.js 22.18 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3500.

| Comando         | Qué hace                                                                |
| --------------- | ----------------------------------------------------------------------- |
| `npm test`      | Prueba el mensaje del pedido, los plazos, los filtros y las categorías  |
| `npm run lint`  | Revisa el código                                                        |
| `npm run build` | Genera la versión de producción (`npm start` la abre en el puerto 3501) |

## Cómo poner los datos reales

| Qué cambiar                                     | Dónde                   |
| ----------------------------------------------- | ----------------------- |
| Nombre, canales de mensajes, entregas y aviso   | `data/negocio.ts`       |
| Categorías, tipos, productos, precios y colores | `data/productos.ts`     |
| Preguntas frecuentes, envíos y pagos            | `data/preguntas.ts`     |
| Historia y pasos del tejido                     | `app/sobre-mi/page.tsx` |
| Colores de la marca                             | `app/globals.css`       |

**Una categoría nueva**, por ejemplo amigurumis: ya está creada en `categorias` dentro de `data/productos.ts`. Basta con agregar productos con `categoria: "amigurumis"` y aparecerá en el inicio, el catálogo y el pie. Para otra categoría, agrégala a la lista con su nombre, descripción, material y cuidados. `npm test` avisa si un producto usa una categoría o un tipo que no existe.

**Canales de mensajes:** en `canales`, dentro de `data/negocio.ts`. Hoy solo está encendido Instagram (`instagram: "miinos.crochet"`). Para sumar WhatsApp, escribe el número con código de país, por ejemplo `whatsapp: "51987654321"`: su botón abre el chat con el pedido ya escrito. Para Facebook, escribe el usuario de la página (`facebook: "usuario"`) y se abre su chat de Messenger. El primer canal encendido es el principal; si hay más de uno, el pedido muestra un botón por canal, y la cabecera, el menú y el pie enlazan a cada perfil.

**Precios:** cuando sean los definitivos, deja `avisoPrecios` vacío en `data/negocio.ts` y el aviso desaparece.

**Fotos:** pon las fotos en `public/fotos/` y agrega sus rutas al producto, por ejemplo `fotos: ["/fotos/ramo-6-rosas-1.jpg", "/fotos/ramo-6-rosas-2.jpg"]`. La primera es la portada.

**Dominio:** en Vercel la dirección se toma sola. Con un dominio propio, define `NEXT_PUBLIC_SITE_URL` (ver `.env.example`).
