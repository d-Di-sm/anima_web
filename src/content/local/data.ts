/**
 * Contenido de muestra (Fase 0-2). Copy editorial provisional en español;
 * las imágenes referencian ids reales del manifiesto, curadas por sección.
 * En Fase 3 este archivo se sustituye por Sanity — misma forma de datos.
 */
import type {
  Article,
  EventItem,
  Experience,
  PageContent,
  SiteSettings,
  Venue,
  VisitInfo,
} from '../types'

export const siteSettings: SiteSettings = {
  siteName: 'Ánima Los Cabos',
  heroTitle: 'Ánima',
  heroTagline: 'Donde el desierto aprende a respirar.',
  heroImage: {
    imageId: 'general/animavillage-virroylola-0001',
    alt: 'Ánima al atardecer: volúmenes de piedra y ladrillo frente al mar de Los Cabos',
  },
  social: { instagram: 'https://www.instagram.com/animaloscabos' },
}

export const pages: PageContent[] = [
  {
    id: 'home',
    title: 'Ánima',
    tagline: 'Donde el desierto aprende a respirar.',
    intro: [
      'Entre la sierra y el mar de Baja California Sur, Ánima no se construyó sobre el paisaje: se construyó con él.',
      'Ladrillo, piedra y luz. Un pueblo abierto donde la arquitectura, el arte, la gastronomía y la calma comparten la misma plaza.',
    ],
    hero: {
      imageId: 'general/animavillage-virroylola-0002',
      alt: 'Luna sobre los volúmenes de piedra y ladrillo de Ánima a la hora azul',
    },
  },
  {
    id: 'discover',
    title: 'Explora Ánima',
    tagline: 'Un lugar que se recorre como una historia.',
    intro: [
      'Cada pasaje de Ánima conduce a un mundo distinto: la moda, la mesa, la obra, el silencio.',
    ],
    hero: {
      imageId: 'general/animavillage-virroylola-0009',
      alt: 'Acceso principal de Ánima Village con su letrero entre palmeras',
    },
  },
  {
    id: 'retail',
    title: 'Distrito',
    tagline: 'Las casas del mundo, en casa.',
    intro: [
      'Marcas internacionales habitan volúmenes de ladrillo hechos a mano. Cada tienda es una galería; cada vitrina, un cuadro.',
    ],
    hero: {
      imageId: 'general/animavillage-abril-1166',
      alt: 'Mujer con sombrero y bolsas de compra bajando una escalinata frente a un muro de ladrillo',
    },
  },
  {
    id: 'dining',
    title: 'La Mesa',
    tagline: 'El atardecer también se sirve.',
    intro: [
      'Terrazas abiertas al Pacífico, fuego lento y producto de la península. En Ánima se come con todos los sentidos.',
    ],
    hero: {
      imageId: 'general/animavillagea-2304',
      alt: 'Terraza de restaurante con comensales al atardecer y el paisaje de Los Cabos al fondo',
    },
  },
  {
    id: 'architecture',
    title: 'Arquitectura',
    tagline: 'Piedra que guarda la luz.',
    intro: [
      'Un pueblo contemporáneo levantado con oficios ancestrales: ladrillo cocido, piedra de la región y sombras que caminan con el sol.',
    ],
    hero: {
      imageId: 'general/animavillage-virroylola-0002',
      alt: 'La luna sobre muros de piedra y ladrillo a la hora azul',
    },
  },
  {
    id: 'art',
    title: 'Arte',
    tagline: 'La obra vive afuera.',
    intro: [
      'Instalaciones que interrumpen el paisaje y lo celebran. El programa de arte de Ánima convierte plazas y patios en salas abiertas.',
    ],
    hero: {
      imageId: 'general/animavillage-abril-0353',
      alt: 'Vista aérea de una instalación de arte rosa y verde rodeada de público',
    },
  },
  {
    id: 'wellness',
    title: 'Wellness',
    tagline: 'El lujo de no hacer nada, bien hecho.',
    intro: [
      'Amaneceres de movimiento y atardeceres de pausa. El bienestar en Ánima no es un servicio: es el ritmo natural del lugar.',
    ],
    hero: {
      imageId: 'general/animavillagea-1809',
      alt: 'Práctica de yoga al atardecer entre palmeras, a contraluz',
    },
  },
  {
    id: 'events',
    title: 'Eventos',
    tagline: 'Cada noche, una razón.',
    intro: [
      'Conciertos en la azotea, cine bajo las estrellas, tradición viva. El calendario de Ánima es la vida pública del pueblo.',
    ],
    hero: {
      imageId: 'general/animavillage-may-0444',
      alt: 'Patio central de Ánima convertido en cine al aire libre durante el atardecer',
    },
  },
  {
    id: 'journal',
    title: 'Revista',
    tagline: 'Historias con vista al mar.',
    intro: [
      'Conversaciones, oficios y miradas que dan contexto a lo que ves al caminar Ánima.',
    ],
    hero: {
      imageId: 'general/dsc-4816-websize-3',
      alt: 'Escalinata entre árboles y un cactus cardón, con muros de ladrillo',
    },
  },
  {
    id: 'visit',
    title: 'Tu visita',
    tagline: 'Llegar es fácil. Irse, no tanto.',
    intro: [
      'Horarios, accesos y todo lo necesario para planear tu recorrido por Ánima.',
    ],
    hero: {
      imageId: 'general/animavillage-virroylola-0009',
      alt: 'Acceso principal de Ánima Village con su letrero entre palmeras',
    },
  },
]

export const venues: Venue[] = [
  {
    id: 'venue-zimmermann',
    slug: 'zimmermann',
    type: 'retail',
    name: 'Zimmermann',
    tagline: 'La primera boutique de la casa australiana en México.',
    description:
      'Entre columnas de madera y un cardón centenario, la vitrina de Zimmermann enmarca la moda como si fuera paisaje.',
    hero: {
      imageId: 'general/zimm-los-cabos-4x5-6',
      alt: 'Fachada de la boutique Zimmermann con un cactus cardón frente al ladrillo artesanal',
    },
    featured: true,
  },
  {
    id: 'venue-rag-bone',
    slug: 'rag-and-bone',
    type: 'retail',
    name: 'rag & bone',
    tagline: 'Nueva York, versión Pacífico.',
    description:
      'Un pabellón de pérgolas de madera y piedra clara donde el minimalismo urbano encuentra la luz del desierto.',
    hero: {
      imageId: 'general/animavillagea-1409',
      alt: 'Fachada de rag & bone bajo una pérgola de madera, con una persona caminando',
    },
    featured: true,
  },
  {
    id: 'venue-skims',
    slug: 'skims',
    type: 'retail',
    name: 'SKIMS',
    tagline: 'Suavidad en un volumen de arena.',
    description: 'Un monolito cálido que se abre al paseo, entre jacarandas y piso de piedra.',
    hero: {
      imageId: 'general/animavillagea-1529',
      alt: 'Fachada de SKIMS con una mujer caminando frente a un árbol',
    },
    featured: true,
  },
  {
    id: 'venue-birkenstock',
    slug: 'birkenstock',
    type: 'retail',
    name: 'Birkenstock',
    tagline: 'Tradición alemana, madera oscura, sol de Baja.',
    description: 'Una fachada de listones de madera que cambia con la sombra a lo largo del día.',
    hero: {
      imageId: 'general/dsc-4851-websize-2',
      alt: 'Fachada de madera oscura de la tienda Birkenstock',
    },
    featured: false,
  },
  {
    id: 'venue-sisley',
    slug: 'sisley',
    type: 'wellness',
    name: 'Sisley París',
    tagline: 'Cosmética botánica a la luz dorada.',
    description: 'El ladrillo cocido guarda el sol de la tarde en la esquina de Sisley.',
    hero: {
      imageId: 'general/animavillagea-1735',
      alt: 'Muro de ladrillo de Sisley con farol encendido a la hora dorada',
    },
    featured: false,
  },
]

export const experiences: Experience[] = [
  {
    id: 'exp-sunset-cinema',
    slug: 'cine-al-atardecer',
    title: 'Cine bajo el cielo',
    tagline: 'La plaza se apaga, la pantalla se enciende.',
    story:
      'Cuando cae el sol, el patio central se convierte en una sala abierta: mantas, luz cálida y una película frente al cielo de Baja.',
    hero: {
      imageId: 'general/animavillage-may-0444',
      alt: 'Cine al aire libre en el patio central de Ánima durante el atardecer',
    },
    featured: true,
  },
  {
    id: 'exp-art-walk',
    slug: 'art-walk',
    title: 'Art Walk',
    tagline: 'Un recorrido por la obra que habita el pueblo.',
    story:
      'De patio en patio, la colección de Ánima aparece donde menos la esperas: enmarcada por una ventana de concreto o plantada en la arena.',
    hero: {
      imageId: 'general/animavillage-virroylola-0012',
      alt: 'Instalación de arte rosa y verde vista a través de una ventana de concreto',
    },
    featured: true,
  },
  {
    id: 'exp-luxury-shopping',
    slug: 'paseo-de-compras',
    title: 'El paseo',
    tagline: 'Comprar despacio, como quien pasea.',
    story:
      'Sin prisa y sin pasillos: las casas de moda se descubren caminando entre árboles, plazas y sombra de pérgolas.',
    hero: {
      imageId: 'general/animavillagea-1529',
      alt: 'Mujer caminando frente a la fachada de una boutique en Ánima',
    },
    featured: true,
  },
  {
    id: 'exp-wellness-morning',
    slug: 'manana-de-bienestar',
    title: 'Mañana de bienestar',
    tagline: 'El día empieza en el jardín.',
    story:
      'Movimiento al aire libre con el Pacífico de testigo: yoga, respiración y el primer sol sobre el pasto.',
    hero: {
      imageId: 'general/animavillagea-1782',
      alt: 'Clase de movimiento al aire libre en el jardín de Ánima con el mar al fondo',
    },
    featured: true,
  },
  {
    id: 'exp-architecture-tour',
    slug: 'recorrido-de-arquitectura',
    title: 'Recorrido de arquitectura',
    tagline: 'La historia del lugar, contada por sus muros.',
    story:
      'Un paseo guiado por los oficios detrás de Ánima: el ladrillo hecho a mano, la piedra local y los patios que respiran.',
    hero: {
      imageId: 'general/dji-20251121224549-0072-d-websize-2',
      alt: 'Vista aérea de una escalinata y patio interior de Ánima con un cardón',
    },
    featured: true,
  },
]

export const events: EventItem[] = [
  {
    id: 'event-rooftop-session',
    slug: 'rooftop-sessions',
    title: 'Rooftop Sessions',
    tagline: 'Música en vivo sobre los tejados, con el mar de fondo.',
    dateStart: '2026-08-14T19:30:00-07:00',
    hero: {
      imageId: 'general/animavillage-abril-0297',
      alt: 'Concierto en la azotea de Ánima frente a una instalación de arte',
    },
    featured: true,
  },
  {
    id: 'event-noche-tradicion',
    slug: 'noche-de-tradicion',
    title: 'Noche de tradición',
    tagline: 'Folclor y danza en el corazón del pueblo.',
    dateStart: '2026-09-15T20:00:00-07:00',
    hero: {
      imageId: 'general/animavillage-abril-0598',
      alt: 'Bailarines con trajes tradicionales sobre la azotea al atardecer',
    },
    featured: true,
  },
  {
    id: 'event-plaza-viva',
    slug: 'plaza-viva',
    title: 'Plaza Viva',
    tagline: 'Mariachi, fuentes y la hora dorada de los sábados.',
    dateStart: '2026-08-01T18:00:00-07:00',
    hero: {
      imageId: 'general/animavillage-may-0003',
      alt: 'Mariachis junto a las fuentes de la plaza de Ánima a la hora dorada',
    },
    featured: true,
  },
]

export const articles: Article[] = [
  {
    id: 'article-ladrillo',
    slug: 'el-ladrillo-que-guarda-el-sol',
    title: 'El ladrillo que guarda el sol',
    excerpt:
      'Detrás de cada muro de Ánima hay un oficio: hornos de leña, manos locales y una paleta que nace de la tierra de Baja.',
    category: 'Arquitectura',
    publishedAt: '2026-06-20T09:00:00-07:00',
    hero: {
      imageId: 'general/dsc-4816-websize-3',
      alt: 'Escalinata entre árboles y un cactus cardón, con muros de ladrillo',
    },
    featured: true,
  },
  {
    id: 'article-obra-abierta',
    slug: 'obra-abierta',
    title: 'Obra abierta',
    excerpt:
      'Conversamos con los artistas detrás de las instalaciones rosa y verde que interrumpen —y celebran— el paisaje del pueblo.',
    category: 'Arte',
    publishedAt: '2026-07-02T09:00:00-07:00',
    hero: {
      imageId: 'general/animavillage-abril-0405',
      alt: 'Músico tocando sobre un muro junto a esculturas rosas y verdes',
    },
    featured: true,
  },
  {
    id: 'article-pasaje-amanecer',
    slug: 'los-nombres-del-pueblo',
    title: 'Los nombres del pueblo',
    excerpt:
      'Pasaje del Amanecer, Plaza de las Artes: una guía breve para leer la toponimia de Ánima como se lee un poema.',
    category: 'Lugar',
    publishedAt: '2026-07-10T09:00:00-07:00',
    hero: {
      imageId: 'general/dsc-4825-websize',
      alt: 'Señalética de piedra del Pasaje del Amanecer entre vegetación',
    },
    featured: true,
  },
]

export const visitInfo: VisitInfo = {
  address: 'Ánima Village, Corredor Turístico, Los Cabos, Baja California Sur, México',
  hours: [
    { label: 'Distrito y galerías', value: 'Lunes a domingo · 10:00 – 22:00' },
    { label: 'Restaurantes', value: 'Lunes a domingo · 08:00 – 24:00' },
    { label: 'Eventos', value: 'Consulta el calendario' },
  ],
  directions:
    'A 15 minutos del centro de San José del Cabo y a 25 del aeropuerto internacional (SJD), sobre el corredor turístico.',
  parking: 'Estacionamiento de cortesía y valet en el acceso principal.',
  contactEmail: 'hola@animaloscabos.com',
  mapImage: {
    imageId: 'general/animavillage-may-0463',
    alt: 'Vista aérea nocturna de Ánima Village con sus patios y pasajes iluminados',
  },
  faq: [
    {
      question: '¿Se necesita reservación para visitar Ánima?',
      answer: 'No. El acceso al pueblo es libre; algunos restaurantes y eventos requieren reserva.',
    },
    {
      question: '¿Es un espacio pet-friendly?',
      answer: 'Sí, en las áreas abiertas y terrazas señaladas.',
    },
    {
      question: '¿Cómo me entero de los próximos eventos?',
      answer: 'El calendario se publica en la sección de Eventos y en nuestro Instagram.',
    },
  ],
}
