# Gül · flores tejidas

Tienda web para vender flores tejidas a crochet: ramos, flores sueltas, arreglos y regalos. Quien compra elige el color, escribe el mensaje de la tarjeta y envía el pedido completo por WhatsApp.

> «Gül» es un nombre provisional («rosa» en turco). Los productos, precios, costos de envío y textos son de ejemplo y se cambian en la carpeta `data/`.

![Inicio en escritorio, con un ramo tejido y el botón para ver el catálogo](docs/capturas/escritorio-inicio.jpg)

![Ficha de un ramo con selector de color, mensaje para la tarjeta y personalización](docs/capturas/escritorio-producto.jpg)

<p>
  <img src="docs/capturas/celular-inicio.jpg" alt="Inicio en celular" width="280">
  <img src="docs/capturas/celular-pedido.jpg" alt="Pedido en celular, con una caja de rosas y los datos de entrega" width="280">
</p>

## Funcionalidades

- **Inicio** con productos destacados, categorías y cómo pedir
- **Catálogo** con categorías y filtros por color, precio y orden. Los filtros quedan en la dirección, así que se pueden compartir
- **Ficha de producto** con tres vistas, colores, cantidad, mensaje para la tarjeta y una nota para personalizarlo
- **Carrito** que se guarda en el navegador, también entre pestañas, y un panel lateral que se abre al agregar
- **Pedido por WhatsApp:** el mensaje sale con cada producto, su color, tarjeta, total, forma de entrega y fecha
- **Plazo de tejido:** calcula los días hábiles del pedido y avisa si la fecha pedida es muy cercana
- **Sobre mí y cómo se tejen**, y **preguntas frecuentes** de envíos, tiempos, pagos y cuidados
- **SEO:** título y descripción por página, fichas de tienda, producto y preguntas para Google (schema.org), imagen para compartir por producto, sitemap y robots
- **Pensada primero para el celular**, accesible con teclado y lector de pantalla

Mientras no haya fotos, cada producto se muestra con una ilustración en SVG que cambia según el color elegido.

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
| `npm test`      | Prueba el mensaje del pedido, los plazos y los filtros                  |
| `npm run lint`  | Revisa el código                                                        |
| `npm run build` | Genera la versión de producción (`npm start` la abre en el puerto 3501) |

## Cómo poner los datos reales

| Qué cambiar                                  | Dónde                   |
| -------------------------------------------- | ----------------------- |
| Nombre, WhatsApp, distrito y redes           | `data/negocio.ts`       |
| Productos, precios, colores y días de tejido | `data/productos.ts`     |
| Preguntas frecuentes, envíos y pagos         | `data/preguntas.ts`     |
| Historia y pasos del tejido                  | `app/sobre-mi/page.tsx` |
| Colores de la marca                          | `app/globals.css`       |

**WhatsApp:** escribe el número en `data/negocio.ts` con código de país y sin signos, por ejemplo `51987654321`. Mientras esté vacío, WhatsApp se abre con el pedido escrito y pide elegir a quién enviarlo.

**Fotos:** pon las fotos en `public/fotos/` y agrega sus rutas al producto, por ejemplo `fotos: ["/fotos/ramo-6-rosas-1.jpg", "/fotos/ramo-6-rosas-2.jpg"]`. La primera es la portada. Si un producto no tiene fotos, se sigue mostrando la ilustración.

**Dominio:** en Vercel la dirección se toma sola. Con un dominio propio, define `NEXT_PUBLIC_SITE_URL` (ver `.env.example`).
