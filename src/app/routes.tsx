import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import { PageShell } from '../components/layout/PageShell'
import type { PageId } from '../content/types'

// Code splitting por ruta: cada página es un chunk independiente.
const Home = lazy(() => import('../pages/Home'))
const World = lazy(() => import('../pages/World'))
const NotFound = lazy(() => import('../pages/NotFound'))

const WORLD_ROUTES: { path: string; pageId: PageId }[] = [
  { path: 'discover', pageId: 'discover' },
  { path: 'retail', pageId: 'retail' },
  { path: 'dining', pageId: 'dining' },
  { path: 'art', pageId: 'art' },
  { path: 'wellness', pageId: 'wellness' },
  { path: 'nature', pageId: 'nature' },
  { path: 'programming', pageId: 'events' },
  { path: 'events', pageId: 'events' }, // alias del path anterior
  { path: 'journal', pageId: 'journal' },
  { path: 'visit', pageId: 'visit' },
  // Fuera del navbar, con presencia editorial (auditoría §C1):
  { path: 'architecture', pageId: 'architecture' },
]

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PageShell />}>
        <Route index element={<Home />} />
        {WORLD_ROUTES.map(({ path, pageId }) => (
          <Route key={path} path={path} element={<World pageId={pageId} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
