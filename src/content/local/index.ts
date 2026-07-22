import type { ContentProvider } from '../provider'
import type { VenueType } from '../types'
import { articles, events, experiences, pages, siteSettings, venues, visitInfo } from './data'

/** Implementación local del ContentProvider (Fase 0-2). */
export const localContentProvider: ContentProvider = {
  getSiteSettings: () => Promise.resolve(siteSettings),
  getPages: () => Promise.resolve(pages),
  getPage: (id) => Promise.resolve(pages.find((page) => page.id === id) ?? null),
  getVenues: (type?: VenueType) =>
    Promise.resolve(type ? venues.filter((venue) => venue.type === type) : venues),
  getExperiences: () => Promise.resolve(experiences),
  getEvents: () =>
    Promise.resolve([...events].sort((a, b) => a.dateStart.localeCompare(b.dateStart))),
  getArticles: () =>
    Promise.resolve([...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))),
  getVisitInfo: () => Promise.resolve(visitInfo),
}
