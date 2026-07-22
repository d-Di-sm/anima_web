import type { EventItem } from '../../content/types'
import { AnimatedDivider } from '../primitives/AnimatedDivider'
import { LinkCTA } from '../primitives/LinkCTA'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface EventsStripProps {
  events: EventItem[]
}

const MONTHS = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC']

/** Eventos como piezas editoriales: la fecha es tipografía gigante, nada de tarjetas. */
export function EventsStrip({ events }: EventsStripProps) {
  return (
    <section className="px-(--spacing-gutter) py-section">
      <div className="flex items-end justify-between">
        <div>
          <Text variant="eyebrow">Calendario</Text>
          <Text as="h2" variant="title" className="mt-6">
            Próximamente en Ánima
          </Text>
        </div>
        <LinkCTA to="/events" className="hidden md:inline-flex">
          Ver todos
        </LinkCTA>
      </div>

      <div className="mt-16">
        {events.map((event) => {
          const date = new Date(event.dateStart)
          return (
            <article key={event.id}>
              <AnimatedDivider />
              <div className="grid items-center gap-8 py-10 md:grid-cols-12">
                <div className="flex items-baseline gap-4 md:col-span-3 md:block">
                  <p className="font-display text-[clamp(3rem,7vw,6rem)] leading-none">
                    {date.getDate()}
                  </p>
                  <Text variant="eyebrow" className="md:mt-3">
                    {MONTHS[date.getMonth()]} {date.getFullYear()}
                  </Text>
                </div>
                <div className="md:col-span-5">
                  <Text as="h3" variant="heading">
                    {event.title}
                  </Text>
                  <Text variant="caption" className="mt-3 max-w-md">
                    {event.tagline}
                  </Text>
                </div>
                {event.hero && (
                  <div className="md:col-span-4">
                    <ResponsivePicture
                      image={event.hero.imageId}
                      alt={event.hero.alt}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="block aspect-[4/3] w-full overflow-hidden"
                    />
                  </div>
                )}
              </div>
            </article>
          )
        })}
        <AnimatedDivider />
      </div>
    </section>
  )
}
