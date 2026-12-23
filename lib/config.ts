export type TeamId = "biomagnetismo" | "emociones" | "nutricion";

export interface BookItem {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  pages: number;
  team: TeamId;
  teamLabel: string;
  cover: string;
  inside: [string, string];
  bullets: [string, string, string];
  idealIf: string;
  note?: string;
}

export const SITE_URL = "https://aprende.biomagnetismobens.pe";
export const LEGAL_OWNER = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_EMAIL = "info@charlielingan.com";

export const HOTMART_PACK_URL = "https://pay.hotmart.com/Q108853459K";

export const PRICE = 39.99;
export const PRICE_BEFORE = 249;
export const DISCOUNT_PCT = 84;
export const DEADLINE = "2026-12-31T23:59:59-05:00";

export function fmtUSD(n: number) {
  return Number.isInteger(n) ? `US$ ${n}` : `US$ ${n.toFixed(2)}`;
}

export const WHATSAPP =
  "https://wa.me/51972776329?text=Hola%20Bencio%2C%20tengo%20una%20duda%20sobre%20el%20Pack%20de%20Salud%202027";
export const WHATSAPP_HOME =
  "https://wa.me/51972776329?text=Hola%20Bencio%2C%20quiero%20informaci%C3%B3n%20sobre%20tus%20libros%20y%20cursos";
export const INSTAGRAM = "https://www.instagram.com/biomagnetismobens/";

export const LINKS = {
  curso: "https://biomagnetismobens.pe/pages/curso",
  manual:
    "https://biomagnetismobens.pe/pages/manual-libro-completo-de-biomagnetismo",
  imanes:
    "https://biomagnetismobens.pe/pages/imanes-para-casa-guia-visual-practica-para-el-bienestar-diario-en-tu-hogar",
  reserva: "https://biomagnetismobens.pe/products/reserva",
  tienda: "https://biomagnetismobens.pe/",
};

/**
 * Hook futuro para Meta Pixel (InitiateCheckout) y Google Analytics 4.
 * Se ejecuta al hacer clic en cualquier botón de compra hacia Hotmart.
 */
export function trackCheckout(source = "pack") {
  if (typeof window === "undefined") return;
  // Ejemplo futuro:
  // window.fbq?.("track", "InitiateCheckout", { value: PRICE, currency: "USD", content_name: source });
  // window.gtag?.("event", "begin_checkout", { value: PRICE, currency: "USD", item_id: source });
  void source;
}

export const TEAMS: Record<
  TeamId,
  {
    id: TeamId;
    name: string;
    short: string;
    tagline: string;
    startWith: string;
    bookId: string;
    description: string;
    accentHex: string;
    bgSoftHex: string;
    darkHex: string;
    promoImg: string;
  }
> = {
  biomagnetismo: {
    id: "biomagnetismo",
    name: "Team Biomagnetismo",
    short: "Biomagnetismo",
    tagline: "Entiende los imanes, el pH y el rastreo desde cero.",
    startWith: "Introducción al biomagnetismo → Biomagnetismo completo",
    bookId: "biomagnetismo",
    description:
      "Empieza por la guía corta de 9 páginas para entender cómo funcionan los imanes y luego profundiza en las 201 páginas del manual completo y sus protocolos.",
    accentHex: "#9F233B",
    bgSoftHex: "#F8EDF0",
    darkHex: "#5C1322",
    promoImg: "/img/promo/biomagnetismo.webp",
  },
  emociones: {
    id: "emociones",
    name: "Team Emociones",
    short: "Emociones",
    tagline: "Explora cómo la biodescodificación interpreta cada síntoma.",
    startWith: "Diccionario de biodescodificación ilustrado",
    bookId: "diccionario",
    description:
      "Abre el diccionario ilustrado de 751 páginas por cualquier término que te dé curiosidad y acompáñalo con la guía sobre las cinco leyes biológicas de Hamer.",
    accentHex: "#5B2A4E",
    bgSoftHex: "#F4ECF3",
    darkHex: "#361830",
    promoImg: "/img/promo/emociones.webp",
  },
  nutricion: {
    id: "nutricion",
    name: "Team Nutrición",
    short: "Nutrición y Atlas",
    tagline: "Vitaminas, minerales y el mapa completo de La Red Sanadora.",
    startWith: "Vitaminas y minerales → La Red Sanadora",
    bookId: "vitaminas",
    description:
      "Consulta de un vistazo para qué sirve cada vitamina y mineral, qué alimentos los aportan y cómo se conectan los sistemas en el atlas visual.",
    accentHex: "#1F4D3A",
    bgSoftHex: "#ECF4F0",
    darkHex: "#143326",
    promoImg: "/img/promo/nutricion.webp",
  },
};

export const BOOKS: BookItem[] = [
  {
    id: "biomagnetismo",
    title: "Biomagnetismo: conoce, aprende y aplica",
    subtitle: "Conceptos de todos los niveles desde cero",
    author: "Escrito por Biomagnetismo Bens",
    pages: 201,
    team: "biomagnetismo",
    teamLabel: "Biomagnetismo",
    cover: "/img/covers/biomagnetismo.webp",
    inside: ["/img/inside/biomagnetismo-1.webp", "/img/inside/biomagnetismo-2.webp"],
    bullets: [
      "Par biomagnético, bioenergética y telebioenergética explicados paso a paso",
      "Puntos de rastreo, todos los pares, patologías y fenómeno tumoral",
      "Gráficos didácticos, vocabulario y relación con las emociones",
    ],
    idealIf: "Quieres dominar las bases teóricas y prácticas desde cero.",
  },
  {
    id: "protocolos",
    title: "Protocolos de biomagnetismo por enfermedad",
    subtitle: "Guía práctica de pares biomagnéticos",
    author: "Bencio Lingán",
    pages: 67,
    team: "biomagnetismo",
    teamLabel: "Biomagnetismo",
    cover: "/img/covers/protocolos.webp",
    inside: ["/img/inside/protocolos-1.webp", "/img/inside/protocolos-2.webp"],
    bullets: [
      "Mapas anatómicos claros para ubicar los imanes sin confusiones",
      "Pares agrupados por dolores, síntomas crónicos y molestias frecuentes",
      "Instructivos paso a paso listos para consultar rápidamente",
    ],
    idealIf: "Buscas una guía visual directa para ubicar pares por tema.",
  },
  {
    id: "introduccion",
    title: "Introducción al biomagnetismo",
    subtitle: "Tu primer acercamiento claro y sin rodeos",
    author: "Biomagnetismo Bens",
    pages: 9,
    team: "biomagnetismo",
    teamLabel: "Biomagnetismo",
    cover: "/img/covers/introduccion.webp",
    inside: ["/img/inside/introduccion-1.webp", "/img/inside/introduccion-2.webp"],
    bullets: [
      "Historia breve del magnetismo y del par biomagnético",
      "Definiciones clave: polo norte/sur, fuerza y tipos de imanes",
      "Lectura rápida de 10 minutos antes de pasar al libro completo",
    ],
    idealIf: "Nunca leíste sobre biomagnetismo y quieres empezar hoy mismo.",
  },
  {
    id: "diccionario",
    title: "Diccionario de biodescodificación",
    subtitle: "Edición ilustrada con índices navegables",
    author: "Recopilación de Joan Marc Vilanova i Pujó · Revisado por Biomagnetismo Bens",
    pages: 751,
    team: "emociones",
    teamLabel: "Emociones",
    cover: "/img/covers/diccionario.webp",
    inside: ["/img/inside/diccionario-1.webp", "/img/inside/diccionario-2.webp"],
    bullets: [
      "Índice alfabético A–Z de dolencias y su lectura emocional propuesta",
      "Incluye sección de Protocolos Bio y manual de técnicas de PNL",
      "Capítulo final de anatomía ilustrada para ubicar cada estructura",
    ],
    idealIf: "Te da curiosidad cómo la biodescodificación interpreta las emociones.",
    note: "Las asociaciones descritas reflejan propuestas de los autores citados; no sustituyen diagnóstico médico.",
  },
  {
    id: "hamer",
    title: "Las cinco «leyes biológicas» de Hamer",
    subtitle: "Lectura ilustrada sobre emociones, estrés y salud",
    author: "Guía ilustrada · Bioenergética emocional",
    pages: 20,
    team: "emociones",
    teamLabel: "Emociones",
    cover: "/img/covers/hamer.webp",
    inside: ["/img/inside/hamer-1.webp", "/img/inside/hamer-2.webp"],
    bullets: [
      "Contexto histórico, los 5 postulados y casos narrados paso a paso",
      "Esquemas visuales de las capas embrionarias y la respuesta al estrés",
      "Enfoque responsable: distingue la hipótesis de la validación clínica",
    ],
    idealIf: "Quieres entender de qué trata el modelo de Hamer con mirada crítica.",
    note: "Presenta el modelo histórico junto con su falta de validación clínica.",
  },
  {
    id: "red-sanadora",
    title: "La Red Sanadora · Atlas visual",
    subtitle: "29 entradas en el mapa y 30 fichas de consulta",
    author: "Edición en español del mapa original",
    pages: 54,
    team: "nutricion",
    teamLabel: "Salud integral",
    cover: "/img/covers/red-sanadora.webp",
    inside: ["/img/inside/red-sanadora-1.webp", "/img/inside/red-sanadora-2.webp"],
    bullets: [
      "Mapa navegable por zonas (norte, centro, sur y bordes) para seguir cada ruta",
      "30 fichas temáticas: digestión, tiroides, alergias, sueño y más",
      "Contraste visual entre enfoques convencionales y complementarios",
    ],
    idealIf: "Aprendes mejor con mapas conceptuales y conexiones visuales.",
  },
  {
    id: "vitaminas",
    title: "Vitaminas y minerales",
    subtitle: "Fichas visuales de referencia diaria",
    author: "Edición en español",
    pages: 24,
    team: "nutricion",
    teamLabel: "Nutrición",
    cover: "/img/covers/vitaminas.webp",
    inside: ["/img/inside/vitaminas-1.webp", "/img/inside/vitaminas-2.webp"],
    bullets: [
      "Una ficha clara por nutriente: Calcio, Zinc, Vitamina C, Selenio y más",
      "Señales de deficiencia, función en el cuerpo y fuentes de alimentos",
      "Ingesta diaria recomendada para hombres y mujeres de un vistazo",
    ],
    idealIf: "Lo tuyo es la nutrición práctica y quieres una guía rápida a la mano.",
  },
];

export const BONUS = {
  id: "healing-web",
  title: "Bonus incluido: Póster Healing Web en español",
  pages: 2,
  cover: "/img/covers/healing-web.webp",
  inside: "/img/inside/healing-web-1.webp",
  description:
    "La lámina completa en alta resolución que dio origen al atlas visual La Red Sanadora, lista para ver en pantalla grande o imprimir.",
};

export const TOTAL_BOOK_PAGES = BOOKS.reduce((acc, b) => acc + b.pages, 0); // 1126
