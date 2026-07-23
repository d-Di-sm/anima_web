/**
 * Tipos de dominio del contenido. Espejo conceptual de los esquemas de Sanity
 * (Fase 3): un documento de Sanity se mapea 1:1 a estos tipos.
 */

/** Procedencia del copy: textual/adaptado de documentos oficiales vs. propuesta editorial. */
export type CopyProvenance = 'official-copy' | 'editorial-proposal'

/** Trazabilidad de datos temporales o sujetos a verificación. */
export interface SourceMeta {
  /** Documento u origen del dato (ej. "About.pdf ene-2026", "MT p.18"). */
  source: string
  /** ISO 8601 — última verificación contra la fuente. */
  lastVerifiedAt: string
  status: 'confirmed' | 'pending' | 'unverified'
  validFrom?: string
  validUntil?: string
}

export type PageId =
  | 'home'
  | 'discover'
  | 'retail'
  | 'dining'
  | 'architecture'
  | 'art'
  | 'wellness'
  | 'nature'
  | 'events'
  | 'journal'
  | 'visit'
/* Nota: 'community' podrá añadirse como página propia sin refactor —
   la submarca oficial existe (BG p.8-16); hoy es hilo transversal. */

export type VenueType = 'retail' | 'dining' | 'wellness'

/** Referencia a una imagen del manifiesto generado por el pipeline. */
export interface ImageRef {
  imageId: string
  alt: string
}

export interface SiteSettings {
  siteName: string
  heroTitle: string
  heroTagline: string
  heroTaglineProvenance: CopyProvenance
  heroImage: ImageRef
  social: { instagram?: string }
}

export interface PageContent {
  id: PageId
  title: string
  tagline: string
  /** Procedencia del copy de tagline/intro. */
  provenance: CopyProvenance
  intro: string[]
  /** Frase de pausa editorial (pliego casi vacío tras el hero). */
  quote?: { text: string; provenance: CopyProvenance }
  hero?: ImageRef
}

/** Estado de verificación del directorio de marcas (ver docs/BRAND-DIRECTORY-VERIFICATION.md). */
export type BrandStatus = 'open' | 'comingSoon' | 'unverified' | 'temporarilyFeatured'

/** Entrada del directorio de marcas. La UI pública solo muestra open/comingSoon/temporarilyFeatured. */
export interface Brand {
  id: string
  name: string
  status: BrandStatus
  /** "Primera tienda en México" (About). */
  firstInMexico?: boolean
  /** Categoría del directorio oficial (MT p.19) — pendiente de datos por marca. */
  category?: string
  meta: SourceMeta
}

/** Venue destacado con fotografía propia (subconjunto editorial del directorio). */
export interface Venue {
  id: string
  slug: string
  type: VenueType
  name: string
  tagline: string
  taglineProvenance: CopyProvenance
  description: string
  hero?: ImageRef
  featured: boolean
  meta: SourceMeta
}

export interface Experience {
  id: string
  slug: string
  title: string
  tagline: string
  story: string
  provenance: CopyProvenance
  /** Momento del día en que vive la experiencia: "Mañana", "Atardecer"… */
  moment: string
  hero?: ImageRef
  featured: boolean
}

/** Programación del Village (MT p.18): recurrente, con facilitador acreditado. */
export interface Program {
  id: string
  slug: string
  title: string
  /** Facilitador con nombre propio — la voz oficial siempre acredita. */
  facilitator?: string
  /** Horario legible: "Viernes · 8:30 AM". */
  schedule: string
  frequency: 'weekly' | 'monthly' | 'rotating'
  location?: string
  tagline: string
  taglineProvenance: CopyProvenance
  hero?: ImageRef
  featured: boolean
  meta: SourceMeta
}

export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  provenance: CopyProvenance
  category: string
  /** ISO 8601 */
  publishedAt: string
  hero?: ImageRef
  featured: boolean
  meta?: SourceMeta
}

export type MapPointCategory = 'retail' | 'dining' | 'art' | 'wellness' | 'community' | 'access'

/**
 * Punto del mapa. Hoy se posiciona en porcentaje sobre la imagen aérea;
 * en Fase 4 los mismos documentos alimentarán el mapa 3D.
 */
export interface MapPoint {
  id: string
  label: string
  category: MapPointCategory
  /** Posición porcentual (0-100) sobre el plano/imagen actual. */
  x: number
  y: number
  meta: SourceMeta
}

export interface FaqItem {
  question: string
  answer: string
  provenance: CopyProvenance
}

export interface VisitInfo {
  /** Ubicación general confirmada (sin km — pendiente de confirmación). */
  address: string
  addressMeta: SourceMeta
  hours: { label: string; value: string; meta: SourceMeta }[]
  directions: string
  directionsProvenance: CopyProvenance
  mapImage?: ImageRef
  faq: FaqItem[]
}
