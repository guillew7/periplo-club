export type Article = {
  slug: string;
  title: string;
  subtitle: string;
  category: "Crónicas" | "Notas" | "Entrevistas" | "Archivo";
  date: string;
  author: string;
  image: string;
  featured?: boolean;
  excerpt: string;
  tags: string[];
  quote?: string;
  content: string[];
};

export const articles: Article[] = [
  {
    slug: "yacare-manso-un-poco-demasiado",
    title: "Yacaré Manso",
    subtitle: "Un poco demasiado.",
    category: "Notas",
    date: "Diciembre 2025",
    author: "Periplo Club",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1400&q=80",
    featured: true,
    excerpt: "En una apuesta por reavivar el calor humano entre lo sintético, el proyecto se acerca al nuevo universo de Yacaré Manso desde la canción, el río y la ciudad.",
    tags: ["Canción", "Escena local", "Música popular"],
    quote: "Canciones con agua de río que desembocan en la jungla urbana.",
    content: [
      "Periplo Club se mueve entre recitales, discos y escenas con una escritura que busca escuchar de cerca. En esta nota, Yacaré Manso aparece como un artista que vuelve a una zona vital de su música: una sensibilidad de raíz popular que no renuncia a la fricción del presente.",
      "La pieza editorial trabaja el contraste entre lo sintético y lo humano, entre la ciudad y el cauce del río, para leer el nuevo material como una forma de insistir en la calidez, la cercanía y la canción como refugio.",
      "Más que una reseña cerrada, la nota funciona como una aproximación sensible al clima del proyecto: la lucha cotidiana, el impulso de seguir avanzando y una poética donde el paisaje no es decorado sino motor afectivo."
    ]
  },
  {
    slug: "trotsky-vengaran-punk-rock-de-cepa-uruguaya",
    title: "Trotsky Vengarán",
    subtitle: "Punk rock de cepa uruguaya.",
    category: "Notas",
    date: "Diciembre 2025",
    author: "Periplo Club",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Una lectura frontal, afectiva y de escena sobre una banda histórica del punk rioplatense.",
    tags: ["Punk", "Uruguay", "En vivo"],
    content: [
      "El tono de la nota recupera la persistencia de una banda que sigue sosteniendo una identidad clara dentro del punk rioplatense.",
      "La escritura privilegia la experiencia y la pertenencia de escena antes que el dato frío, en línea con el enfoque editorial de Periplo Club."
    ]
  },
  {
    slug: "la-fuerza-mayor-del-cotidiano-al-carnaval-festivo",
    title: "La Fuerza Mayor",
    subtitle: "Un puente del cotidiano al carnaval festivo.",
    category: "Crónicas",
    date: "Noviembre 2025",
    author: "Periplo Club",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Una crónica sobre el cuerpo, el groove y el pasaje hacia una fiesta de ritmos reinterpretados en el Río de la Plata.",
    tags: ["Crónica", "Carnaval", "Ritmo"],
    quote: "El cuerpo deja lo cotidiano y cruza hacia el carnaval.",
    content: [
      "La nota sigue el momento en que una escucha distraída se vuelve entrega física. Primero aparece la rítmica, después el movimiento, y recién entonces la comprensión de estar frente a una música que invita a bailar sin pedir permiso.",
      "Periplo Club lee a La Fuerza Mayor desde esa transformación corporal: del agite leve de cabeza al baile pleno, de la extrañeza inicial a una familiaridad inmediata con ritmos de otras latitudes pasados por el Río de la Plata.",
      "El texto no describe solamente una banda; describe una situación de escucha compartida donde la música construye confianza entre desconocidos y produce una pequeña comunidad temporal."
    ]
  },
  {
    slug: "cabaret-musica-como-entidad-sagrada",
    title: "Cabaret",
    subtitle: "La música como entidad sagrada para comunicar algo que está vibrando.",
    category: "Notas",
    date: "Noviembre 2025",
    author: "Periplo Club",
    image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Una pieza donde la música aparece como vehículo expresivo, vibración y sentido compartido.",
    tags: ["Notas", "Escucha", "Cultura"],
    content: [
      "La idea central de la nota es que la música no funciona solo como entretenimiento, sino como una forma de transmitir algo que ya vibra en el aire y en los cuerpos.",
      "Ese gesto coincide con el tono general de Periplo Club: escribir sobre música como experiencia sensible y como lenguaje."
    ]
  },
  {
    slug: "el-carnaval-del-mundo-lo-enciende-churupaca",
    title: "“El carnaval del mundo” lo enciende Churupaca",
    subtitle: "Crónica de una noche de reencuentro, baile y música popular sudamericana en el Xirgu.",
    category: "Crónicas",
    date: "2025",
    author: "Periplo Club",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1200&q=80",
    excerpt: "El reencuentro fue leído como fiesta, banquete musical y transformación simbólica de un teatro histórico en territorio de carnaval.",
    tags: ["Churupaca", "Crónica", "Música popular"],
    quote: "Hay carnaval. Hay Churupaca.",
    content: [
      "La crónica sitúa a Churupaca en el Xirgu y construye una escena donde el teatro deja de ser solo arquitectura o tradición para convertirse en espacio vivo de música popular.",
      "Periplo Club enfatiza la mezcla de baile, melancolía, celebración y memoria, y presenta a la banda como un colectivo que trae timbres y resonancias de distintas geografías del continente.",
      "El resultado es una escritura con fuerte imagen de atmósfera: una noche de gala popular donde la historia del lugar y la energía del presente se reorganizan alrededor de la música."
    ]
  },
  {
    slug: "camionero-un-motor-musical-mastodontico",
    title: "Camionero",
    subtitle: "Un motor musical que suena mastodóntico y una coraza humana de sólo dos tipos.",
    category: "Crónicas",
    date: "2025",
    author: "Periplo Club",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Rocanrol robusto, distorsión bien medida y una defensa de lo autogestivo frente a cierta estética contemporánea del disfraz.",
    tags: ["Rocanrol", "Autogestión", "Escena oeste"],
    content: [
      "En esta crónica, Periplo Club pone el foco en la potencia física del dúo y en la sensación de estar frente a un sonido grande, pesado y preciso.",
      "También aparece una dimensión ética: Camionero es leído como apuesta genuina por lo autogestivo, por una escena construida desde la cercanía y no desde la pose digital.",
      "La nota combina paisaje barrial, clima nocturno y descripción sonora para reforzar la identidad concreta del proyecto."
    ]
  },
  {
    slug: "divididos-de-hurlingham-a-paternal",
    title: "Divididos: de Hurlingham a Paternal",
    subtitle: "Recorrido por una noche en suelo sagrado, entre canciones propias, homenajes y memoria popular.",
    category: "Archivo",
    date: "2025",
    author: "Periplo Club",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Una crónica que cruza estadio, barrio, fútbol e historia de la música argentina.",
    tags: ["Divididos", "Historia", "Crónica"],
    content: [
      "La nota vincula el recital con la carga simbólica del estadio y del barrio, sumando capas de historia popular, deportiva y musical.",
      "Ese cruce entre recital y contexto urbano es una de las marcas más interesantes del material actual de Periplo Club."
    ]
  },
  {
    slug: "latelonius-en-clave-rosarina",
    title: "Latelonius",
    subtitle: "Entre lo técnico y el goce orbitando en clave rosarina.",
    category: "Archivo",
    date: "2025",
    author: "Periplo Club",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1200&q=80",
    excerpt: "Jazz, funk y ciudad: una lectura que enlaza técnica, identidad local y sonido contemporáneo.",
    tags: ["Rosario", "Jazz", "Funk"],
    content: [
      "Periplo Club presenta a Latelonius como un proyecto que trabaja con corazón jazzero y cuerpo funk, pero sin quedar atrapado en la etiqueta.",
      "La ciudad de Rosario aparece como parte del marco de lectura: un territorio con peso cultural propio que dialoga con la propuesta sonora."
    ]
  }
];

export const categories = ["Crónicas", "Notas", "Entrevistas", "Archivo"] as const;

export function getFeaturedArticle() {
  return articles.find((article) => article.featured) ?? articles[0];
}

export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: string) {
  return articles.filter((article) => article.category.toLowerCase() === category.toLowerCase());
}
