/**
 * Preguntas frecuentes. Los costos y plazos son de ejemplo:
 * ajústalos a cómo trabajas antes de publicar la web.
 */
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
          "Cada flor se teje cuando haces el pedido. Una flor suelta toma de 1 a 2 días hábiles; un ramo, de 5 a 10. En cada producto verás cuántos días toma, y en el carrito, el plazo de todo tu pedido.",
      },
      {
        pregunta: "Lo necesito para una fecha. ¿Llegan?",
        respuesta:
          "Escribe la fecha en el carrito antes de enviar el pedido. Si no llegamos a tejerlo a tiempo, te lo decimos por WhatsApp antes de que pagues.",
      },
      {
        pregunta: "¿Tienen flores listas para entrega inmediata?",
        respuesta:
          "A veces hay flores sueltas ya tejidas. Pregunta por WhatsApp: si hay en tu color, sale el mismo día.",
      },
    ],
  },
  {
    titulo: "Envíos",
    preguntas: [
      {
        pregunta: "¿Hacen delivery?",
        respuesta:
          "Sí, a todo Lima Metropolitana con motorizado. El costo va de S/ 10 a S/ 25 según el distrito y se confirma por WhatsApp.",
      },
      {
        pregunta: "¿Envían a provincias?",
        respuesta:
          "Sí, por agencia (Shalom u Olva). El envío lo pagas al recoger en la agencia de tu ciudad. El ramo va en una caja para que no se aplaste.",
      },
      {
        pregunta: "¿Puedo recogerlo?",
        respuesta:
          "Sí, sin costo, en un punto de Surquillo que coordinamos por WhatsApp.",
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
          "Los ramos, arreglos y cajitas pueden llevar una tarjeta escrita a mano sin costo. Escribe el mensaje en la ficha del producto.",
      },
      {
        pregunta: "¿Hacen pedidos especiales o por mayor?",
        respuesta:
          "Sí: recuerdos para eventos, ramos de novia o centros de mesa. Escríbenos por WhatsApp con la cantidad y la fecha.",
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
        pregunta: "¿Cómo cuido mis flores tejidas?",
        respuesta:
          "No necesitan agua ni sol. Para quitarles el polvo, sacúdelas suavemente o usa una secadora en aire frío. Si se manchan, límpialas con un paño húmedo, sin sumergirlas.",
      },
    ],
  },
];
