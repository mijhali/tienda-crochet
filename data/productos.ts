/**
 * Catálogo de la tienda. Los productos, precios y colores son de ejemplo:
 * cámbialos por los tuyos. Para mostrar fotos reales, pon los archivos en
 * `public/fotos/` y agrega sus rutas en `fotos` (la primera es la portada).
 * Mientras un producto no tenga fotos, se muestra una ilustración.
 * Los productos actuales son de ejemplo: los precios son referenciales.
 */

/**
 * Categorías de la tienda. Para sumar una (por ejemplo, gorros), agrégala
 * aquí: el catálogo, el menú y el inicio la toman solos. Una categoría sin
 * productos se muestra como «Muy pronto».
 */
export type Categoria = {
  id: string;
  nombre: string;
  descripcion: string;
  /** Se muestra primero y con sus tipos en el inicio. */
  destacada?: boolean;
  /** Subcategorías opcionales, para filtrar dentro de la categoría. */
  tipos?: {
    id: string;
    nombre: string;
    descripcion: string;
    portada: string;
  }[];
  /** Lo que se muestra en la ficha si el producto no dice otra cosa. */
  material: string;
  cuidados: string;
};

export const categorias: Categoria[] = [
  {
    id: "flores",
    nombre: "Flores",
    descripcion: "Ramos, flores sueltas y arreglos que no se marchitan.",
    destacada: true,
    tipos: [
      {
        id: "ramos",
        nombre: "Ramos",
        descripcion: "Para cumpleaños, aniversarios y graduaciones.",
        portada: "ramo-6-rosas",
      },
      {
        id: "flores-sueltas",
        nombre: "Flores sueltas",
        descripcion: "Una flor con su tallo, para regalar o armar tu ramo.",
        portada: "girasol",
      },
      {
        id: "arreglos",
        nombre: "Arreglos",
        descripcion: "En maceta o en caja, para decorar la casa o la oficina.",
        portada: "maceta-suculenta",
      },
      {
        id: "detalles",
        nombre: "Detalles",
        descripcion: "Regalos pequeños: llaveros, cajitas y recuerdos.",
        portada: "llavero-flor",
      },
    ],
    material: "Hilo de algodón peinado y tallo de alambre forrado.",
    cuidados: "No necesita agua. Quítale el polvo con aire frío de secadora.",
  },
  {
    id: "amigurumis",
    nombre: "Amigurumis",
    descripcion: "Muñequitos y peluches tejidos, con relleno antialérgico.",
    material: "Hilo de algodón y relleno de fibra antialérgica.",
    cuidados: "Lávalo a mano con agua fría y déjalo secar a la sombra.",
  },
  {
    id: "accesorios",
    nombre: "Accesorios",
    descripcion: "Bolsos, vinchas, scrunchies y llaveros.",
    material: "Hilo de algodón.",
    cuidados: "Lávalo a mano con agua fría y sécalo en plano.",
  },
  {
    id: "ropa",
    nombre: "Ropa",
    descripcion: "Tops, chalinas y gorros tejidos a tu medida.",
    material: "Hilo de algodón o acrílico, según la prenda.",
    cuidados:
      "Lávala a mano con agua fría y sécala en plano para que no se estire.",
  },
  {
    id: "decoracion",
    nombre: "Decoración",
    descripcion: "Posavasos, canastas y cojines para la casa.",
    material: "Hilo de algodón y trapillo.",
    cuidados: "Sacúdelo y, si hace falta, lávalo a mano con agua fría.",
  },
];

export type ColorId =
  | "rojo"
  | "rosado"
  | "palo-rosa"
  | "durazno"
  | "amarillo"
  | "blanco"
  | "lila"
  | "celeste";

/** `hilo` es el color principal; `sombra`, el tono de los puntos tejidos. */
export const colores: Record<
  ColorId,
  { nombre: string; hilo: string; sombra: string }
> = {
  rojo: { nombre: "Rojo", hilo: "#c8323f", sombra: "#8e1f2b" },
  rosado: { nombre: "Rosado", hilo: "#ec8fa8", sombra: "#c45f7d" },
  "palo-rosa": { nombre: "Palo rosa", hilo: "#e3b4ad", sombra: "#b98279" },
  durazno: { nombre: "Durazno", hilo: "#f4a77f", sombra: "#cf7a52" },
  amarillo: { nombre: "Amarillo", hilo: "#f6c64a", sombra: "#cf9a1d" },
  blanco: { nombre: "Blanco", hilo: "#fbf6ee", sombra: "#d5c7b4" },
  lila: { nombre: "Lila", hilo: "#b59ad6", sombra: "#8269a8" },
  celeste: { nombre: "Celeste", hilo: "#9cc6e4", sombra: "#6797bd" },
};

/** Flores que sabe dibujar la ilustración de reemplazo. */
export type TipoFlor =
  "rosa" | "girasol" | "tulipan" | "margarita" | "lavanda" | "suculenta";

/** Cómo se presenta el producto en la ilustración. */
export type Presentacion = "suelta" | "ramo" | "maceta" | "caja" | "llavero";

export type Producto = {
  slug: string;
  nombre: string;
  /** Id de una de las `categorias`. */
  categoria: string;
  /** Id de uno de los `tipos` de la categoría, si los tiene. */
  tipo?: string;
  /** En soles. */
  precio: number;
  /** Una o dos oraciones: se usan en las tarjetas y en Google. */
  resumen: string;
  descripcion: string;
  medidas: string;
  /** Días hábiles que toma tejerlo después de confirmar el pedido. */
  diasTejido: number;
  /** El primero es el color con el que se muestra. */
  colores: ColorId[];
  /** Si se puede agregar una tarjeta con mensaje. */
  tarjeta: boolean;
  destacado?: boolean;
  /** Rutas dentro de `public/`, por ejemplo "/fotos/ramo-6-rosas-1.jpg". */
  fotos?: string[];
  /** Dibujo que se muestra mientras no haya fotos (solo flores). */
  ilustracion?: {
    presentacion: Presentacion;
    /** La primera flor toma el color elegido; las demás, su color natural. */
    flores: TipoFlor[];
  };
};

export const productos: Producto[] = [
  {
    slug: "ramo-6-rosas",
    nombre: "Ramo de 6 rosas",
    categoria: "flores",
    tipo: "ramos",
    precio: 95,
    resumen: "Seis rosas tejidas con follaje y papel kraft. El clásico.",
    descripcion:
      "Seis rosas de pétalos enrollados, cada una con su tallo forrado y dos hojas, envueltas en papel kraft y cinta de tela. Es el ramo más pedido para aniversarios.",
    medidas: "45 cm de alto, 25 cm de ancho",
    diasTejido: 5,
    colores: ["rojo", "rosado", "palo-rosa", "blanco", "lila"],
    tarjeta: true,
    destacado: true,
    ilustracion: {
      presentacion: "ramo",
      flores: ["rosa", "rosa", "rosa", "rosa", "rosa", "rosa"],
    },
  },
  {
    slug: "ramo-girasoles",
    nombre: "Ramo de girasoles",
    categoria: "flores",
    tipo: "ramos",
    precio: 85,
    resumen: "Tres girasoles grandes con lavanda. Alegra cualquier mesa.",
    descripcion:
      "Tres girasoles de 10 cm con centro tejido en punto puff, acompañados de ramitas de lavanda. Ideal para graduaciones y para decir «gracias».",
    medidas: "40 cm de alto, 22 cm de ancho",
    diasTejido: 5,
    colores: ["amarillo", "durazno"],
    tarjeta: true,
    destacado: true,
    ilustracion: {
      presentacion: "ramo",
      flores: ["girasol", "girasol", "girasol", "lavanda", "lavanda"],
    },
  },
  {
    slug: "ramo-primavera",
    nombre: "Ramo primavera",
    categoria: "flores",
    tipo: "ramos",
    precio: 120,
    resumen: "Rosas, tulipanes y margaritas en un ramo mixto y colorido.",
    descripcion:
      "Un ramo mixto con dos rosas, dos tulipanes, margaritas y lavanda. Tú eliges el color de las rosas y el resto se combina con ellas.",
    medidas: "48 cm de alto, 30 cm de ancho",
    diasTejido: 7,
    colores: ["rosado", "durazno", "lila", "palo-rosa"],
    tarjeta: true,
    destacado: true,
    ilustracion: {
      presentacion: "ramo",
      flores: ["rosa", "tulipan", "margarita", "rosa", "lavanda", "margarita"],
    },
  },
  {
    slug: "ramo-12-rosas",
    nombre: "Ramo de 12 rosas",
    categoria: "flores",
    tipo: "ramos",
    precio: 175,
    resumen: "Doce rosas para una ocasión grande. Se pide con anticipación.",
    descripcion:
      "Doce rosas con follaje, papel de dos tonos y lazo grande. Por su tamaño, conviene pedirlo con al menos dos semanas de anticipación.",
    medidas: "55 cm de alto, 35 cm de ancho",
    diasTejido: 10,
    colores: ["rojo", "rosado", "blanco"],
    tarjeta: true,
    ilustracion: {
      presentacion: "ramo",
      flores: ["rosa", "rosa", "rosa", "rosa", "rosa", "rosa", "rosa"],
    },
  },
  {
    slug: "rosa",
    nombre: "Rosa",
    categoria: "flores",
    tipo: "flores-sueltas",
    precio: 18,
    resumen: "Una rosa con tallo y hojas. Para regalar sola o sumar a un ramo.",
    descripcion:
      "Rosa de pétalos enrollados con tallo de alambre forrado en hilo verde y una hoja. Si pides varias, puedes mezclar colores.",
    medidas: "30 cm de alto",
    diasTejido: 2,
    colores: ["rojo", "rosado", "palo-rosa", "durazno", "blanco", "lila"],
    tarjeta: false,
    destacado: true,
    ilustracion: { presentacion: "suelta", flores: ["rosa"] },
  },
  {
    slug: "girasol",
    nombre: "Girasol",
    categoria: "flores",
    tipo: "flores-sueltas",
    precio: 22,
    resumen: "Un girasol grande con centro en punto puff.",
    descripcion:
      "Girasol de 10 cm de diámetro, con doble fila de pétalos y centro tejido en punto puff marrón. Tallo firme y dos hojas.",
    medidas: "32 cm de alto, flor de 10 cm",
    diasTejido: 2,
    colores: ["amarillo", "durazno"],
    tarjeta: false,
    ilustracion: { presentacion: "suelta", flores: ["girasol"] },
  },
  {
    slug: "tulipan",
    nombre: "Tulipán",
    categoria: "flores",
    tipo: "flores-sueltas",
    precio: 16,
    resumen: "Tulipán de tres pétalos, sencillo y elegante.",
    descripcion:
      "Tulipán de tres pétalos con relleno suave para que mantenga la forma. Tallo largo y una hoja alargada.",
    medidas: "30 cm de alto",
    diasTejido: 2,
    colores: ["rojo", "rosado", "amarillo", "lila", "blanco", "durazno"],
    tarjeta: false,
    ilustracion: { presentacion: "suelta", flores: ["tulipan"] },
  },
  {
    slug: "margarita",
    nombre: "Margarita",
    categoria: "flores",
    tipo: "flores-sueltas",
    precio: 12,
    resumen: "Margarita blanca con centro amarillo. La más sencilla.",
    descripcion:
      "Margarita de doce pétalos con centro amarillo, en tallo de alambre forrado. Queda linda en un frasquito o sumada a un ramo.",
    medidas: "28 cm de alto",
    diasTejido: 1,
    colores: ["blanco", "lila", "celeste"],
    tarjeta: false,
    ilustracion: { presentacion: "suelta", flores: ["margarita"] },
  },
  {
    slug: "maceta-suculenta",
    nombre: "Suculenta en maceta",
    categoria: "flores",
    tipo: "arreglos",
    precio: 35,
    resumen: "Una suculenta que no hay que regar, en maceta de barro.",
    descripcion:
      "Suculenta tejida en dos tonos de verde, en una maceta de barro de 8 cm. Perfecta para el escritorio.",
    medidas: "12 cm de alto, maceta de 8 cm",
    diasTejido: 3,
    colores: ["rosado", "lila", "durazno"],
    tarjeta: false,
    destacado: true,
    ilustracion: { presentacion: "maceta", flores: ["suculenta"] },
  },
  {
    slug: "maceta-tulipanes",
    nombre: "Tulipanes en maceta",
    categoria: "flores",
    tipo: "arreglos",
    precio: 65,
    resumen: "Tres tulipanes en maceta de barro pintada a mano.",
    descripcion:
      "Tres tulipanes del color que elijas, fijados en una maceta de barro de 10 cm pintada a mano. Decora sin necesitar agua ni sol.",
    medidas: "30 cm de alto, maceta de 10 cm",
    diasTejido: 5,
    colores: ["rosado", "amarillo", "lila", "rojo"],
    tarjeta: true,
    ilustracion: {
      presentacion: "maceta",
      flores: ["tulipan", "tulipan", "tulipan"],
    },
  },
  {
    slug: "caja-rosas",
    nombre: "Caja de rosas",
    categoria: "flores",
    tipo: "arreglos",
    precio: 110,
    resumen: "Rosas en caja redonda con tapa. Un regalo que se guarda.",
    descripcion:
      "Siete rosas dentro de una caja redonda de cartón forrado, con tapa y cinta. Se puede agregar una tarjeta con tu mensaje.",
    medidas: "Caja de 18 cm de diámetro",
    diasTejido: 6,
    colores: ["rojo", "rosado", "blanco", "palo-rosa"],
    tarjeta: true,
    destacado: true,
    ilustracion: {
      presentacion: "caja",
      flores: ["rosa", "rosa", "rosa", "rosa", "rosa"],
    },
  },
  {
    slug: "llavero-flor",
    nombre: "Llavero de flor",
    categoria: "flores",
    tipo: "detalles",
    precio: 10,
    resumen: "Una florcita tejida en argolla metálica. Ideal para recuerdos.",
    descripcion:
      "Margarita o rosa pequeña con argolla metálica. Muy pedido como recuerdo de baby shower, primera comunión o cumpleaños: pregunta por precio desde 20 unidades.",
    medidas: "Flor de 5 cm",
    diasTejido: 1,
    colores: ["rosado", "lila", "celeste", "amarillo", "blanco"],
    tarjeta: false,
    ilustracion: { presentacion: "llavero", flores: ["margarita"] },
  },
  {
    slug: "cajita-detalle",
    nombre: "Cajita detalle",
    categoria: "flores",
    tipo: "detalles",
    precio: 45,
    resumen: "Dos flores pequeñas y una tarjeta en cajita kraft.",
    descripcion:
      "Una rosa y una margarita pequeñas dentro de una cajita kraft con visor, con tarjeta escrita a mano. El regalo para «porque sí».",
    medidas: "Caja de 12 × 12 cm",
    diasTejido: 3,
    colores: ["rosado", "rojo", "lila", "durazno"],
    tarjeta: true,
    ilustracion: { presentacion: "caja", flores: ["rosa", "margarita"] },
  },
];

export function productoPorSlug(slug: string) {
  return productos.find((producto) => producto.slug === slug);
}

export function categoriaPorId(id: string) {
  return categorias.find((categoria) => categoria.id === id);
}

export function nombreCategoria(id: string) {
  return categoriaPorId(id)?.nombre ?? id;
}

/** Tipos de una categoría que tienen al menos un producto. */
export function tiposConProductos(categoria: Categoria) {
  return (categoria.tipos ?? []).filter((tipo) =>
    productos.some((p) => p.categoria === categoria.id && p.tipo === tipo.id),
  );
}

/** Categorías con productos, la destacada primero. */
export const categoriasActivas = categorias
  .filter((categoria) => productos.some((p) => p.categoria === categoria.id))
  .sort((a, b) => Number(Boolean(b.destacada)) - Number(Boolean(a.destacada)));

/** Categorías que todavía no tienen productos. */
export const categoriasProximas = categorias.filter(
  (categoria) => !categoriasActivas.includes(categoria),
);
