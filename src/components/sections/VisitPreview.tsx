import type { VisitInfo } from '../../content/types'
import { MapPreview } from '../../features/map/MapPreview'
import { AnimatedDivider } from '../primitives/AnimatedDivider'
import { LinkCTA } from '../primitives/LinkCTA'
import { Text } from '../primitives/Text'

interface VisitPreviewProps {
  visitInfo: VisitInfo
}

/** Planifica tu visita: mapa (placeholder → 3D en Fase 4), horarios y FAQ. */
export function VisitPreview({ visitInfo }: VisitPreviewProps) {
  return (
    <section className="px-(--spacing-gutter) py-section">
      <Text variant="eyebrow">Tu visita</Text>
      <Text as="h2" variant="title" className="mt-6 max-w-2xl">
        Llegar es fácil. Irse, no tanto.
      </Text>

      <div className="mt-16 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <MapPreview image={visitInfo.mapImage} className="block aspect-[4/3] w-full overflow-hidden" />
          <Text variant="caption" className="mt-4">
            {visitInfo.address}
          </Text>
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <div className="space-y-8">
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
              <Text variant="eyebrow">Estacionamiento</Text>
              <Text variant="body" className="mt-2 text-content-muted">
                {visitInfo.parking}
              </Text>
            </div>
          </div>

          <div className="mt-12">
            {visitInfo.faq.map((item) => (
              <details key={item.question} className="group border-t border-hairline py-4 last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between font-sans text-[0.9375rem] [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span aria-hidden className="text-content-muted transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <Text variant="body" className="mt-3 max-w-md text-content-muted">
                  {item.answer}
                </Text>
              </details>
            ))}
          </div>

          <div className="mt-12">
            <LinkCTA to="/visit">Planifica tu visita</LinkCTA>
          </div>
        </div>
      </div>
      <AnimatedDivider className="mt-24" />
    </section>
  )
}
