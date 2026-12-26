/**
 * Preguntas frecuentes. Los costos y plazos son de ejemplo:
 * ajústalos a cómo trabajas antes de publicar la web.
 */
import { canalPrincipal } from "../lib/canales.ts";

const canal = canalPrincipal.nombre;

export const gruposPreguntas: {
  titulo: string;
  preguntas: { pregunta: string; respuesta: string }[];
}[] = [
  {
    titulo: "Tiempos de tejido",
    preguntas: [
      {
        pregunta: "¿Cuánto demora mi pedido?",
        respuesta:
          "Cada pieza se teje cuando haces el pedido. Una flor suelta toma de 1 a 2 días hábiles; un ramo, de 5 a 10. En cada producto verás cuántos días toma, y en el carrito, el plazo de todo tu pedido.",
      },
      {
        pregunta: "Lo necesito para una fecha. ¿Llegan?",
        respuesta: `Escribe la fecha en el carrito antes de enviar el pedido. Si no llegamos a tejerlo a tiempo, te lo decimos por ${canal} antes de que pagues.`,
      },
      {
        pregunta: "¿Tienen productos listos para entrega inmediata?",
        respuesta: `A veces hay piezas ya tejidas, sobre todo flores sueltas. Pregunta por ${canal}: si hay en tu color, sale el mismo día.`,
      },
    ],
  },
  {
    titulo: "Envíos",
    preguntas: [
      {
        pregunta: "¿Hacen delivery?",
        respuesta: `Sí, a todo Lima Metropolitana con motorizado. El costo depende del distrito y te lo confirmamos por ${canal} antes de que pagues.`,
      },
      {
        pregunta: "¿Envían a provincias?",
        respuesta:
          "Por ahora solo hacemos delivery dentro de Lima. Si estás en provincia, escríbenos y vemos si se puede coordinar.",
      },
    ],
  },
  {
    titulo: "Personalización",
    preguntas: [
      {
        pregunta: "¿Puedo elegir los colores?",
        respuesta:
          "Sí. Cada producto muestra los colores disponibles, y en la nota de personalización puedes pedir combinaciones, por ejemplo «3 rojas y 3 blancas».",
      },
      {
        pregunta: "¿Incluye tarjeta?",
        respuesta:
          "Los ramos, arreglos y regalos pueden llevar una tarjeta escrita a mano sin costo. Escribe el mensaje en la ficha del producto.",
      },
      {
        pregunta: "¿Tejen cosas que no están en el catálogo?",
        respuesta: `Sí: amigurumis, accesorios, recuerdos para eventos o ramos de novia. Escríbenos por ${canal} con tu idea, la cantidad y la fecha.`,
      },
    ],
  },
  {
    titulo: "Pagos y cuidados",
    preguntas: [
      {
        pregunta: "¿Cómo pago?",
        respuesta:
          "Por Yape, Plin o transferencia. Para empezar a tejer pedimos la mitad como adelanto y el resto antes de la entrega.",
      },
      {
        pregunta: "¿Cómo cuido mis tejidos?",
        respuesta:
          "Las flores no necesitan agua ni sol: para quitarles el polvo, sacúdelas o usa una secadora en aire frío. Si algo se mancha, límpialo con un paño húmedo. En cada producto verás sus cuidados.",
      },
    ],
  },
];
