import { m } from 'framer-motion'
import { useState } from 'react'
import type { MapPoint, MapPointCategory, VisitInfo } from '../../content/types'
import { MapPreview } from '../../features/map/MapPreview'
import { track } from '../../lib/analytics'
import { fadeUp, stagger } from '../../motion/presets'
import { VIEWPORT_ONCE } from '../../motion/tokens'
import { AnimatedDivider } from '../primitives/AnimatedDivider'
import { LinkCTA } from '../primitives/LinkCTA'
import { Text } from '../primitives/Text'

interface VisitPreviewProps {
  visitInfo: VisitInfo
  mapPoints?: MapPoint[]
}

const FILTERS: { id: MapPointCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Todo' },
  { id: 'retail', label: 'Tiendas' },
  { id: 'dining', label: 'Mesa' },
  { id: 'art', label: 'Arte' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'community', label: 'Comunidad' },
  { id: 'access', label: 'Accesos' },
]

const CATEGORY_LABEL: Record<MapPointCategory, string> = {
  retail: 'Tiendas',
  dining: 'Mesa',
  art: 'Arte',
  wellness: 'Wellness',
  community: 'Comunidad',
  access: 'Acceso',
}

/**
 * Planifica tu visita: mapa con marcadores (placeholder del 3D de Fase 4),
 * filtros y lista sincronizados por hover/focus, información práctica y FAQ.
 */
export function VisitPreview({ visitInfo, mapPoints = [] }: VisitPreviewProps) {
  const [filter, setFilter] = useState<MapPointCategory | 'all'>('all')
  const [activeId, setActiveId] = useState<string | null>(null)

  const visiblePoints = filter === 'all' ? mapPoints : mapPoints.filter((p) => p.category === filter)

  return (
    <section className="px-(--spacing-gutter) py-section">
      <m.div initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} variants={stagger(0, 0.1)}>
        <m.div variants={fadeUp}>
          <Text variant="eyebrow">Tu visita</Text>
        </m.div>
        <m.div variants={fadeUp}>
          <Text as="h2" variant="title" className="mt-6 max-w-2xl">
            Llegar es fácil. Irse, no tanto.
          </Text>
        </m.div>
      </m.div>

      <div className="mt-16 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <MapPreview
            image={visitInfo.mapImage}
            points={visiblePoints}
            activeId={activeId}
            onSelect={setActiveId}
            className="aspect-[4/3] w-full"
          />
          <Text variant="caption" className="mt-4">
            {visitInfo.address}
          </Text>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          {mapPoints.length > 0 && (
            <>
              <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label="Filtrar lugares del mapa">
                {FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      setFilter(f.id)
                      setActiveId(null)
                      track('map_interaction', { action: 'filter', filter: f.id })
                    }}
                    aria-pressed={filter === f.id}
                    className={`border-b pb-1 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.24em] transition-colors duration-300 ${
                      filter === f.id
                        ? 'border-content text-content'
                        : 'border-transparent text-content-muted hover:text-content'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <ul className="mt-8">
                {visiblePoints.map((point) => (
                  <li key={point.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(activeId === point.id ? null : point.id)}
                      onMouseEnter={() => setActiveId(point.id)}
                      onMouseLeave={() => setActiveId(null)}
                      onFocus={() => setActiveId(point.id)}
                      onBlur={() => setActiveId(null)}
                      aria-pressed={activeId === point.id}
                      className={`flex w-full items-baseline justify-between border-t border-hairline py-3 text-left transition-colors duration-300 ${
                        activeId === point.id ? 'text-content' : 'text-content-muted hover:text-content'
                      }`}
                    >
                      <span className="font-sans text-[0.9375rem]">{point.label}</span>
                      <span className="font-sans text-[0.625rem] uppercase tracking-[0.2em]">
                        {CATEGORY_LABEL[point.category]}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-hairline pt-6">
                <span onClick={() => track('visit_cta_click', { context: 'map' })}>
                  <LinkCTA to="/discover">Explorar el distrito</LinkCTA>
                </span>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-20 grid gap-10 md:grid-cols-4">
        {visitInfo.hours.map((entry) => (
          <div key={entry.label}>
            <Text variant="eyebrow">{entry.label}</Text>
            <Text variant="body" className="mt-2">
              {entry.value}
            </Text>
          </div>
        ))}
        <div>
          <Text variant="eyebrow">Cómo llegar</Text>
          <Text variant="body" className="mt-2 text-content-muted">
            {visitInfo.directions}
          </Text>
        </div>
        <div>
          <Text variant="eyebrow">Síguenos</Text>
          <a
            href="https://www.instagram.com/animavillagecabo"
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block font-sans text-[1.0625rem] underline-offset-4 hover:underline"
          >
            @animavillagecabo
          </a>
        </div>
      </div>

      <div className="mt-20 max-w-2xl">
        {visitInfo.faq.map((item) => (
          <details key={item.question} className="group border-t border-hairline py-4 last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-sans text-[0.9375rem] [&::-webkit-details-marker]:hidden">
              {item.question}
              <span aria-hidden className="text-content-muted transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
                +
              </span>
            </summary>
            <Text variant="body" className="mt-3 max-w-md text-content-muted">
              {item.answer}
            </Text>
          </details>
        ))}
      </div>

      <div className="mt-14">
        <span onClick={() => track('visit_cta_click', { context: 'section' })}>
          <LinkCTA to="/visit">Planifica tu visita</LinkCTA>
        </span>
      </div>
      <AnimatedDivider className="mt-24" />
    </section>
  )
}
