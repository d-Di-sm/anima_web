import type {
  Article,
  Brand,
  Experience,
  MapPoint,
  PageContent,
  PageId,
  Program,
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
  /** Directorio completo de marcas (incluye `unverified` — la UI pública debe filtrar). */
  getBrands(): Promise<Brand[]>
  getVenues(type?: VenueType): Promise<Venue[]>
  getExperiences(): Promise<Experience[]>
  /** Programación recurrente del Village (siempre-activa + rotativa). */
  getPrograms(): Promise<Program[]>
  getArticles(): Promise<Article[]>
  getVisitInfo(): Promise<VisitInfo>
  getMapPoints(): Promise<MapPoint[]>
}
