import type { ContentProvider } from '../provider'
import type { VenueType } from '../types'
import { articles, brands, experiences, mapPoints, pages, programs, siteSettings, venues, visitInfo } from './data'

/** Implementación local del ContentProvider (Fase 1-2). */
export const localContentProvider: ContentProvider = {
  getSiteSettings: () => Promise.resolve(siteSettings),
  getPages: () => Promise.resolve(pages),
  getPage: (id) => Promise.resolve(pages.find((page) => page.id === id) ?? null),
  getBrands: () => Promise.resolve(brands),
  getVenues: (type?: VenueType) =>
    Promise.resolve(type ? venues.filter((venue) => venue.type === type) : venues),
  getExperiences: () => Promise.resolve(experiences),
  getPrograms: () => Promise.resolve(programs),
  getArticles: () =>
    Promise.resolve([...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))),
  getVisitInfo: () => Promise.resolve(visitInfo),
  getMapPoints: () => Promise.resolve(mapPoints),
}
