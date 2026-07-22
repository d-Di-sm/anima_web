import type {
  Article,
  EventItem,
  Experience,
  PageContent,
  PageId,
  SiteSettings,
  Venue,
  VenueType,
  VisitInfo,
} from './types'

/**
 * Contrato de acceso a contenido. La UI SOLO conoce esta interfaz.
 *
 * Implementaciones:
 *  - `local/`  — datos tipados en el repo (Fase 0-2).
 *  - `sanity/` — cliente GROQ contra Sanity (Fase 3), misma interfaz.
 */
export interface ContentProvider {
  getSiteSettings(): Promise<SiteSettings>
  getPages(): Promise<PageContent[]>
  getPage(id: PageId): Promise<PageContent | null>
  getVenues(type?: VenueType): Promise<Venue[]>
  getExperiences(): Promise<Experience[]>
  getEvents(): Promise<EventItem[]>
  getArticles(): Promise<Article[]>
  getVisitInfo(): Promise<VisitInfo>
}
