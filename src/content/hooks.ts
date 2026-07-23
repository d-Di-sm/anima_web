import { useQuery } from '@tanstack/react-query'
import { useContent } from '../app/providers/ContentContext'
import type { PageId, VenueType } from './types'

export function useSiteSettings() {
  const content = useContent()
  return useQuery({ queryKey: ['siteSettings'], queryFn: () => content.getSiteSettings() })
}

export function usePages() {
  const content = useContent()
  return useQuery({ queryKey: ['pages'], queryFn: () => content.getPages() })
}

export function usePage(id: PageId) {
  const content = useContent()
  return useQuery({ queryKey: ['page', id], queryFn: () => content.getPage(id) })
}

export function useVenues(type?: VenueType) {
  const content = useContent()
  return useQuery({ queryKey: ['venues', type ?? 'all'], queryFn: () => content.getVenues(type) })
}

export function useExperiences() {
  const content = useContent()
  return useQuery({ queryKey: ['experiences'], queryFn: () => content.getExperiences() })
}

export function usePrograms() {
  const content = useContent()
  return useQuery({ queryKey: ['programs'], queryFn: () => content.getPrograms() })
}

export function useBrands() {
  const content = useContent()
  return useQuery({ queryKey: ['brands'], queryFn: () => content.getBrands() })
}

export function useArticles() {
  const content = useContent()
  return useQuery({ queryKey: ['articles'], queryFn: () => content.getArticles() })
}

export function useVisitInfo() {
  const content = useContent()
  return useQuery({ queryKey: ['visitInfo'], queryFn: () => content.getVisitInfo() })
}

export function useMapPoints() {
  const content = useContent()
  return useQuery({ queryKey: ['mapPoints'], queryFn: () => content.getMapPoints() })
}
