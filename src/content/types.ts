/**
 * Tipos de dominio del contenido. Espejo conceptual de los esquemas de Sanity
 * (Fase 3): un documento de Sanity se mapea 1:1 a estos tipos.
 */

export type PageId =
  | 'home'
  | 'discover'
  | 'retail'
  | 'dining'
  | 'architecture'
  | 'art'
  | 'wellness'
  | 'events'
  | 'journal'
  | 'visit'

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
  heroImage: ImageRef
  social: { instagram?: string }
}

export interface PageContent {
  id: PageId
  title: string
  tagline: string
  intro: string[]
  hero?: ImageRef
}

export interface Venue {
  id: string
  slug: string
  type: VenueType
  name: string
  tagline: string
  description: string
  hero?: ImageRef
  featured: boolean
}

export interface Experience {
  id: string
  slug: string
  title: string
  tagline: string
  story: string
  hero?: ImageRef
  featured: boolean
}

export interface EventItem {
  id: string
  slug: string
  title: string
  tagline: string
  /** ISO 8601 */
  dateStart: string
  dateEnd?: string
  hero?: ImageRef
  featured: boolean
}

export interface Article {
  id: string
  slug: string
  title: string
  excerpt: string
  category: string
  /** ISO 8601 */
  publishedAt: string
  hero?: ImageRef
  featured: boolean
}

export interface FaqItem {
  question: string
  answer: string
}

export interface VisitInfo {
  address: string
  hours: { label: string; value: string }[]
  directions: string
  parking: string
  contactEmail: string
  mapImage?: ImageRef
  faq: FaqItem[]
}
