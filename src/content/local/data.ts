/**
 * Capa de contenido local (Fase 1-2). En Fase 3 se sustituye por Sanity.
 *
 * Reglas de esta capa (auditoría aprobada, jul 2026):
 *  - Datos factuales SOLO con respaldo documental → `meta: SourceMeta`.
 *  - Copy textual/adaptado de documentos oficiales → provenance 'official-copy'.
 *  - Copy creativo nuevo (sobrio, no-cliché, revisable) → 'editorial-proposal'.
 *  - Conflictos entre About.pdf y Marketing Tools → status 'unverified'
 *    (ver docs/BRAND-DIRECTORY-VERIFICATION.md); la UI pública no los muestra.
 *  - Sin email/teléfono/km/estacionamiento: no confirmados.
 */
import type {
  Article,
  Brand,
  Experience,
  MapPoint,
  PageContent,
  Program,
  SiteSettings,
  SourceMeta,
  Venue,
  VisitInfo,
} from '../types'

const VERIFIED = '2026-07-22'
const src = (source: string, status: SourceMeta['status'] = 'confirmed', extra?: Partial<SourceMeta>): SourceMeta => ({
  source,
  lastVerifiedAt: VERIFIED,
  status,
  ...extra,
})

export const siteSettings: SiteSettings = {
  siteName: 'Ánima Village',
  heroTitle: 'Ánima',
  // Adaptación directa de "a place to gather, explore, and return to" (About).
  heroTagline: 'Un lugar al que llegas, exploras y vuelves.',
  heroTaglineProvenance: 'official-copy',
  heroImage: {
    imageId: 'general/animavillage-virroylola-0001',
    alt: 'Ánima Village al atardecer: volúmenes de piedra y ladrillo frente al mar de Los Cabos',
  },
  social: { instagram: 'https://www.instagram.com/animavillagecabo' },
}

export const pages: PageContent[] = [
  {
    id: 'home',
    title: 'Ánima Village',
    tagline: 'Un Village que se despliega con el tiempo.',
    provenance: 'official-copy',
    intro: [
      'Más que un centro comercial, Ánima es un Village al aire libre en Cabo del Sol: un lugar para reunirse, explorar y volver, arraigado en la naturaleza y la comunidad.',
      'Cerca de ochenta espacios de retail, gastronomía, arte, wellness y momentos cotidianos, pensados para recorrerse a tu propio ritmo.',
    ],
    // Frase textual del espécimen tipográfico oficial (BG p.23).
    quote: {
      text: 'The space between heaven and earth, night and day, man and nature, land and sea.',
      provenance: 'official-copy',
    },
    hero: {
      imageId: 'general/animavillage-virroylola-0002',
      alt: 'Luna sobre los volúmenes de piedra y ladrillo de Ánima a la hora azul',
    },
  },
  {
    id: 'discover',
    title: 'Discover',
    tagline: 'Aquí se viene a desconectar.',
    provenance: 'official-copy',
    intro: [
      'A Cabo se viene por el silencio, el asombro y la belleza natural. Ánima honra ese espíritu: un pueblo sin ruido visual, que invita a la curiosidad y al descubrimiento.',
    ],
    hero: {
      imageId: 'general/animavillage-virroylola-0009',
      alt: 'Acceso principal de Ánima Village con su letrero entre palmeras',
    },
  },
  {
    id: 'retail',
    title: 'Retail',
    tagline: 'Cada marca, parte de una historia colectiva.',
    provenance: 'official-copy',
    intro: [
      'De lo esencial a la pieza única: las casas del mundo habitan volúmenes de ladrillo hecho a mano, con vitrinas que se descubren caminando.',
    ],
    hero: {
      imageId: 'general/animavillage-abril-1166',
      alt: 'Mujer con sombrero y bolsas de compra bajando una escalinata frente a un muro de ladrillo',
    },
  },
  {
    id: 'dining',
    title: 'Gastronomía',
    tagline: 'El atardecer también se sirve.',
    provenance: 'editorial-proposal',
    intro: [
      'Cocina casual, conceptos de temporada y pop-ups que celebran los sabores de la región, en patios y terrazas abiertas.',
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
    provenance: 'editorial-proposal',
    intro: [
      'Un pueblo contemporáneo levantado con oficios: ladrillo cocido, piedra de la región y sombras que caminan con el sol. La arquitectura de Ánima se cuenta en Discover, Nature y el Journal.',
    ],
    hero: {
      imageId: 'general/animavillage-virroylola-0002',
      alt: 'La luna sobre muros de piedra y ladrillo a la hora azul',
    },
  },
  {
    id: 'art',
    title: 'Art & Culture',
    tagline: 'Donde la inspiración es una experiencia de todos los días.',
    provenance: 'official-copy',
    intro: [
      'Ánima es casa de Arte Abierto, un espacio de arte contemporáneo integrado al Village: una invitación a pausar, observar y dejar que la obra forme parte del paseo.',
    ],
    hero: {
      imageId: 'general/animavillage-abril-0353',
      alt: 'Vista aérea de una instalación de arte rosa y verde rodeada de público',
    },
  },
  {
    id: 'wellness',
    title: 'Wellness',
    tagline: 'Un entorno para nutrir mente, cuerpo y alma.',
    provenance: 'official-copy',
    intro: [
      'Yoga, tai chi, respiración y sonido: rituales semanales al aire libre que acompañan la vida diaria del Village.',
    ],
    hero: {
      imageId: 'general/animavillagea-1809',
      alt: 'Práctica de yoga al atardecer entre palmeras, a contraluz',
    },
  },
  {
    id: 'nature',
    title: 'Nature',
    tagline: 'Un oasis conectado al gran paisaje.',
    provenance: 'official-copy',
    intro: [
      'Cardones, palmas y piedra local entre la sierra y el mar: en Ánima la naturaleza no es escenografía, es anfitriona. La arquitectura se construyó con el paisaje, no sobre él.',
    ],
    hero: {
      imageId: 'general/animavillagea-1791',
      alt: 'Cardón frente a una fachada de madera y estuco a la luz de la tarde',
    },
  },
  {
    id: 'events',
    title: 'Programming',
    tagline: 'People attract people.',
    provenance: 'official-copy',
    intro: [
      'Mercado orgánico, rituales de bienestar, música al atardecer, cine al aire libre y talleres: la programación evoluciona cada mes para acompañar la vida del Village.',
    ],
    hero: {
      imageId: 'general/animavillage-may-0444',
      alt: 'Patio central de Ánima convertido en cine al aire libre durante el atardecer',
    },
  },
  {
    id: 'journal',
    title: 'Journal',
    tagline: 'Historias con vista al mar.',
    provenance: 'editorial-proposal',
    intro: ['Conversaciones, oficios y miradas que dan contexto a lo que ves al caminar Ánima.'],
    hero: {
      imageId: 'general/dsc-4816-websize-3',
      alt: 'Escalinata entre árboles y un cactus cardón, con muros de ladrillo',
    },
  },
  {
    id: 'visit',
    title: 'Visit',
    tagline: 'Visítanos y sé parte de nuestra historia.',
    provenance: 'official-copy',
    intro: ['Horarios, cómo llegar y lo necesario para recorrer Ánima a tu propio ritmo.'],
    hero: {
      imageId: 'general/animavillage-virroylola-0009',
      alt: 'Acceso principal de Ánima Village con su letrero entre palmeras',
    },
  },
]

/* ── Directorio de marcas ─────────────────────────────────────────────────
   Fuentes: About.pdf (ene 2026) y MT p.13 (ene–mar 2026). Conflictos → 'unverified'.
   Detalle por marca: docs/BRAND-DIRECTORY-VERIFICATION.md. La UI pública solo
   muestra open / comingSoon / temporarilyFeatured. */
const OPEN_CONFIRMED = [
  'Abercrombie & Fitch', 'AllSaints', 'Alo Yoga', 'Bath & Body Works', 'Birkenstock',
  'Boss', 'Coach', 'Columbia', 'Farm Rio', 'Ferragamo', 'Golden Goose', 'Guess',
  'Lululemon', 'Maje', 'Nike', 'Psycho Bunny', 'Salomon', 'Sandro', 'Scalpers',
  'Sephora', 'Sisley', 'Skims', 'Sunglass Hut', 'Zadig & Voltaire',
]
const COMING_SOON = [
  'Brunello Cucinelli', 'Gong Cha', 'La Lupita', 'Marte', 'Massimo Dutti',
  'Nieve de Olla', 'Oysho', 'Roche Bobois', 'Starbucks', 'Zara', 'Zara Home',
]
const UNVERIFIED = [
  'Purificación García', "Victoria's Secret", 'MacStore', 'Orlebar Brown',
  'Calvin Klein', 'Colombian Corner', 'Assouline', 'Hugo Boss',
]

const slugify = (name: string) =>
  name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const brands: Brand[] = [
  ...OPEN_CONFIRMED.map((name) => ({
    id: `brand-${slugify(name)}`,
    name,
    status: 'open' as const,
    meta: src('About.pdf ene-2026 + MT p.13'),
  })),
  {
    id: 'brand-rag-bone',
    name: 'Rag & Bone',
    status: 'open',
    firstInMexico: true,
    meta: src('About.pdf ene-2026 + MT p.13'),
  },
  {
    id: 'brand-zimmermann',
    name: 'Zimmermann',
    status: 'open',
    firstInMexico: true,
    meta: src('About.pdf ene-2026 + MT p.13'),
  },
  {
    id: 'brand-cream-cafe',
    name: 'Cream Café',
    status: 'open',
    category: 'dining',
    meta: src('About.pdf ene-2026 + MT p.13'),
  },
  {
    id: 'brand-las-venenosas',
    name: 'Las Venenosas',
    status: 'temporarilyFeatured',
    category: 'dining',
    meta: src('About.pdf ene-2026 + MT p.14', 'confirmed', { validFrom: '2026-01-01', validUntil: '2026-03-31' }),
  },
  ...COMING_SOON.map((name) => ({
    id: `brand-${slugify(name)}`,
    name,
    status: 'comingSoon' as const,
    meta: src('MT p.13', 'pending'),
  })),
  ...UNVERIFIED.map((name) => ({
    id: `brand-${slugify(name)}`,
    name,
    status: 'unverified' as const,
    meta: src('Conflicto About vs MT — ver BRAND-DIRECTORY-VERIFICATION.md', 'unverified'),
  })),
]

/* ── Venues destacados (con fotografía propia del shooting) ── */
export const venues: Venue[] = [
  {
    id: 'venue-zimmermann',
    slug: 'zimmermann',
    type: 'retail',
    name: 'Zimmermann',
    tagline: 'La primera boutique de la casa australiana en México.',
    taglineProvenance: 'official-copy',
    description:
      'Entre columnas de madera y un cardón, la vitrina de Zimmermann enmarca la moda como parte del paisaje.',
    hero: {
      imageId: 'general/zimm-los-cabos-4x5-6',
      alt: 'Fachada de la boutique Zimmermann con un cactus cardón frente al ladrillo artesanal',
    },
    featured: true,
    meta: src('About.pdf ene-2026'),
  },
  {
    id: 'venue-rag-bone',
    slug: 'rag-and-bone',
    type: 'retail',
    name: 'Rag & Bone',
    tagline: 'Su primera tienda en México, bajo una pérgola de madera.',
    taglineProvenance: 'official-copy',
    description:
      'Un pabellón de piedra clara donde el minimalismo urbano encuentra la luz del desierto.',
    hero: {
      imageId: 'general/animavillagea-1409',
      alt: 'Fachada de Rag & Bone bajo una pérgola de madera, con una persona caminando',
    },
    featured: true,
    meta: src('About.pdf ene-2026'),
  },
  {
    id: 'venue-skims',
    slug: 'skims',
    type: 'retail',
    name: 'Skims',
    tagline: 'Suavidad en un volumen de arena.',
    taglineProvenance: 'editorial-proposal',
    description: 'Un monolito cálido que se abre al paseo, entre árboles y piso de piedra.',
    hero: {
      imageId: 'general/animavillagea-1529',
      alt: 'Fachada de Skims con una mujer caminando frente a un árbol',
    },
    featured: true,
    meta: src('About.pdf ene-2026'),
  },
  {
    id: 'venue-birkenstock',
    slug: 'birkenstock',
    type: 'retail',
    name: 'Birkenstock',
    tagline: 'Madera oscura bajo el sol de Baja.',
    taglineProvenance: 'editorial-proposal',
    description: 'Una fachada de listones que cambia con la sombra a lo largo del día.',
    hero: {
      imageId: 'general/dsc-4851-websize-2',
      alt: 'Fachada de madera oscura de la tienda Birkenstock',
    },
    featured: false,
    meta: src('About.pdf ene-2026'),
  },
  {
    id: 'venue-cream-cafe',
    slug: 'cream-cafe',
    type: 'dining',
    name: 'Cream Café',
    tagline: 'Pizzas y cocina casual, ya abierto.',
    taglineProvenance: 'official-copy',
    description:
      'La primera mesa del Village: pizzas al horno y cocina casual para el paseo de todos los días.',
    hero: {
      imageId: 'general/animavillagea-2304',
      alt: 'Terraza de restaurante con comensales al atardecer',
    },
    featured: true,
    meta: src('About.pdf ene-2026'),
  },
  {
    id: 'venue-sisley',
    slug: 'sisley',
    type: 'wellness',
    name: 'Sisley París',
    tagline: 'Cosmética botánica a la luz dorada.',
    taglineProvenance: 'editorial-proposal',
    description: 'El ladrillo cocido guarda el sol de la tarde en la esquina de Sisley.',
    hero: {
      imageId: 'general/animavillagea-1735',
      alt: 'Muro de ladrillo de Sisley con farol encendido a la hora dorada',
    },
    featured: false,
    meta: src('About.pdf ene-2026'),
  },
]

/* ── Maneras de vivir Ánima (editorial, ancladas en programación real) ── */
export const experiences: Experience[] = [
  {
    id: 'exp-sunset-cinema',
    slug: 'cine-al-aire-libre',
    title: 'Cine bajo el cielo',
    tagline: 'La plaza se apaga, la pantalla se enciende.',
    story: 'Cuando cae el sol, el patio central se convierte en una sala abierta frente al cielo de Baja.',
    provenance: 'editorial-proposal',
    moment: 'Noche',
    hero: {
      imageId: 'general/animavillage-may-0444',
      alt: 'Cine al aire libre en el patio central de Ánima durante el atardecer',
    },
    featured: true,
  },
  {
    id: 'exp-art-walk',
    slug: 'arte-abierto',
    title: 'Un paseo por Arte Abierto',
    tagline: 'Pausar, observar, seguir caminando.',
    story: 'La obra aparece donde menos la esperas: enmarcada por una ventana de concreto o plantada en la arena.',
    provenance: 'official-copy',
    moment: 'Tarde',
    hero: {
      imageId: 'general/animavillage-virroylola-0012',
      alt: 'Instalación de arte rosa y verde vista a través de una ventana de concreto',
    },
    featured: true,
  },
  {
    id: 'exp-paseo',
    slug: 'el-paseo',
    title: 'El paseo',
    tagline: 'Descubrir cada vitrina por serendipia.',
    story: 'Sin pasillos y sin prisa: las casas de moda se encuentran caminando entre plazas, árboles y pérgolas.',
    provenance: 'official-copy',
    moment: 'Todo el día',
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
    story: 'Movimiento y respiración al aire libre con el Pacífico de testigo, antes de que abran las tiendas.',
    provenance: 'editorial-proposal',
    moment: 'Mañana',
    hero: {
      imageId: 'general/animavillagea-1782',
      alt: 'Clase de movimiento al aire libre en el jardín de Ánima con el mar al fondo',
    },
    featured: true,
  },
  {
    id: 'exp-recorrido',
    slug: 'recorrido-del-pueblo',
    title: 'Recorrido del pueblo',
    tagline: 'La historia del lugar, contada por sus muros.',
    story: 'Ladrillo hecho a mano, piedra local y patios que respiran: la arquitectura de Ánima se recorre a pie.',
    provenance: 'editorial-proposal',
    moment: 'Mediodía',
    hero: {
      imageId: 'general/dji-20251121224549-0072-d-websize-2',
      alt: 'Vista aérea de una escalinata y patio interior de Ánima con un cardón',
    },
    featured: true,
  },
]

/* ── Programación real (MT p.18 + About) ── */
export const programs: Program[] = [
  {
    id: 'prog-organic-market',
    slug: 'mercado-organico',
    title: 'Mercado orgánico',
    schedule: 'Lunes · 10:00 – 14:00',
    frequency: 'weekly',
    tagline: 'Producto local, pan de masa madre, cacao y cuidado natural.',
    taglineProvenance: 'official-copy',
    hero: {
      imageId: 'general/animavillage-may-0003',
      alt: 'La plaza de Ánima con sus fuentes a la hora dorada',
    },
    featured: true,
    meta: src('MT p.18'),
  },
  {
    id: 'prog-yoga',
    slug: 'yoga',
    title: 'Yoga con Emilia',
    facilitator: 'Emilia',
    schedule: 'Viernes · 8:30 AM',
    frequency: 'weekly',
    tagline: 'El ritual que abre la semana del Village.',
    taglineProvenance: 'editorial-proposal',
    hero: {
      imageId: 'general/animavillagea-1809',
      alt: 'Práctica de yoga al atardecer entre palmeras',
    },
    featured: true,
    meta: src('MT p.18'),
  },
  {
    id: 'prog-taichi',
    slug: 'tai-chi',
    title: 'Tai Chi con Guillermo',
    facilitator: 'Guillermo Ruiz',
    schedule: 'Martes · 5:00 PM',
    frequency: 'weekly',
    location: 'Jardín Arte Abierto',
    tagline: 'Respiración, movimiento, presencia.',
    taglineProvenance: 'official-copy',
    hero: {
      imageId: 'general/animavillagea-1782',
      alt: 'Sesión de movimiento en el jardín con el mar al fondo',
    },
    featured: true,
    meta: src('MT p.7 y p.18'),
  },
  {
    id: 'prog-breathwork',
    slug: 'breathwork',
    title: 'Breathwork con Alfredo',
    facilitator: 'Alfredo',
    schedule: 'Cada tercer sábado del mes',
    frequency: 'monthly',
    tagline: 'Una pausa profunda, una vez al mes.',
    taglineProvenance: 'editorial-proposal',
    featured: false,
    meta: src('MT p.18'),
  },
  {
    id: 'prog-sound-healing',
    slug: 'sound-healing',
    title: 'Sound Healing con Erin',
    facilitator: 'Erin',
    schedule: 'Último domingo del mes',
    frequency: 'monthly',
    tagline: 'El mes cierra en frecuencia.',
    taglineProvenance: 'editorial-proposal',
    featured: false,
    meta: src('MT p.18'),
  },
  {
    id: 'prog-sunset-music',
    slug: 'musica-al-atardecer',
    title: 'Música al atardecer',
    schedule: 'Domingos, al caer el sol',
    frequency: 'weekly',
    tagline: 'Sesiones en vivo cuando el día se suaviza.',
    taglineProvenance: 'official-copy',
    hero: {
      imageId: 'general/animavillage-abril-0297',
      alt: 'Concierto en la azotea de Ánima al atardecer',
    },
    featured: true,
    meta: src('MT p.18'),
  },
  {
    id: 'prog-outdoor-cinema',
    slug: 'cine-al-aire-libre',
    title: 'Cine al aire libre',
    schedule: 'Programación rotativa',
    frequency: 'rotating',
    tagline: 'Una película bajo el cielo de Baja.',
    taglineProvenance: 'editorial-proposal',
    hero: {
      imageId: 'general/animavillage-may-0444',
      alt: 'Cine al aire libre en el patio central de Ánima',
    },
    featured: true,
    meta: src('MT p.18'),
  },
  {
    id: 'prog-talleres',
    slug: 'talleres',
    title: 'Talleres de arte y cerámica',
    schedule: 'Fines de semana · programación rotativa',
    frequency: 'rotating',
    tagline: 'Para niños y adultos: manos en el barro, ojos en el color.',
    taglineProvenance: 'editorial-proposal',
    featured: false,
    meta: src('MT p.18'),
  },
]

/* ── Journal (anclado en hechos; redacciones marcadas por procedencia) ── */
export const articles: Article[] = [
  {
    id: 'article-cruzvillegas',
    slug: 'el-alma-mineral',
    title: 'El alma mineral de Cruzvillegas',
    excerpt:
      'La instalación inaugural de Arte Abierto, ensamblada in situ con materiales de construcción, explora lo que el artista llama su "alma mineral" — su ánima.',
    provenance: 'official-copy',
    category: 'Arte y Cultura',
    publishedAt: '2026-03-01T09:00:00-07:00',
    hero: {
      imageId: 'general/animavillage-virroylola-0043',
      alt: 'Esculturas de carretillas en rosa y verde dentro de un patio murado',
    },
    featured: true,
    meta: src('About.pdf + MT p.14', 'confirmed', { validUntil: '2026-12-31' }),
  },
  {
    id: 'article-ladrillo',
    slug: 'el-ladrillo-que-guarda-el-sol',
    title: 'El ladrillo que guarda el sol',
    excerpt:
      'Detrás de cada muro de Ánima hay un oficio: ladrillo cocido, piedra de la región y una paleta que nace de la tierra de Baja.',
    provenance: 'editorial-proposal',
    category: 'Arquitectura',
    publishedAt: '2026-06-20T09:00:00-07:00',
    hero: {
      imageId: 'general/dsc-4816-websize-3',
      alt: 'Escalinata entre árboles y un cactus cardón, con muros de ladrillo',
    },
    featured: true,
  },
  {
    id: 'article-nombres',
    slug: 'los-nombres-del-pueblo',
    title: 'Los nombres del pueblo',
    excerpt:
      'Pasaje del Atardecer, Pasaje del Amanecer, Jardín Arte Abierto: una guía breve para leer la toponimia de Ánima como se lee un poema.',
    provenance: 'editorial-proposal',
    category: 'El Village',
    publishedAt: '2026-07-10T09:00:00-07:00',
    hero: {
      imageId: 'general/dsc-4825-websize',
      alt: 'Señalética de piedra del Pasaje del Amanecer entre vegetación',
    },
    featured: true,
  },
]

export const visitInfo: VisitInfo = {
  address: 'Cabo del Sol, Los Cabos, Baja California Sur, México',
  addressMeta: src('About.pdf + MT p.16 (km exacto pendiente de confirmación)'),
  hours: [
    {
      label: 'Retail',
      value: 'Lunes a domingo · 11:00 – 21:00',
      meta: src('MT p.13/14/19'),
    },
    {
      label: 'Programación',
      value: 'Consulta el calendario del mes',
      meta: src('MT p.18'),
    },
  ],
  directions: 'Sobre la Carretera Transpeninsular, en Cabo del Sol, entre Cabo San Lucas y San José del Cabo.',
  directionsProvenance: 'official-copy',
  mapImage: {
    imageId: 'general/animavillage-may-0463',
    alt: 'Vista aérea nocturna de Ánima Village con sus patios y pasajes iluminados',
  },
  faq: [
    {
      question: '¿Cuál es el horario del Village?',
      answer: 'Las tiendas abren todos los días de 11:00 a 21:00. La programación tiene horarios propios.',
      provenance: 'official-copy',
    },
    {
      question: '¿Cómo me registro a la programación?',
      answer:
        'El registro y los detalles se publican en nuestro Instagram, @animavillagecabo. Algunas sesiones tienen cupo limitado.',
      provenance: 'official-copy',
    },
    {
      question: '¿Dónde está Ánima?',
      answer: 'En Cabo del Sol, sobre la Carretera Transpeninsular, Los Cabos, Baja California Sur.',
      provenance: 'official-copy',
    },
  ],
}

/* ── Mapa: lugares reales con posiciones placeholder sobre la aérea ──
   Posiciones pendientes del mapa/ilustración oficial (asset solicitado). */
export const mapPoints: MapPoint[] = [
  { id: 'point-acceso', label: 'Acceso principal', category: 'access', x: 12, y: 78, meta: src('Foto virroylola-0009', 'pending') },
  { id: 'point-plaza', label: 'Plaza central', category: 'community', x: 46, y: 62, meta: src('MT p.18 (plazas)', 'pending') },
  { id: 'point-pasaje-atardecer', label: 'Pasaje del Atardecer', category: 'retail', x: 62, y: 30, meta: src('MT p.19', 'pending') },
  { id: 'point-pasaje-amanecer', label: 'Pasaje del Amanecer', category: 'retail', x: 30, y: 38, meta: src('Señalética fotografiada (dsc-4825)', 'pending') },
  { id: 'point-jardin-arte-abierto', label: 'Jardín Arte Abierto', category: 'art', x: 74, y: 52, meta: src('MT p.7', 'pending') },
  { id: 'point-cream', label: 'Cream Café', category: 'dining', x: 86, y: 74, meta: src('About.pdf', 'pending') },
]
