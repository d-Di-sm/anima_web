import { Seo } from '../lib/seo'
import { AnimatedDivider } from '../components/primitives/AnimatedDivider'
import { ResponsivePicture } from '../components/primitives/ResponsivePicture'
import { Text } from '../components/primitives/Text'
import { VisitPreview } from '../components/sections/VisitPreview'
import { useArticles, useEvents, usePage, useVenues, useVisitInfo } from '../content/hooks'
import type { PageId, VenueType } from '../content/types'

const VENUE_TYPE_BY_PAGE: Partial<Record<PageId, VenueType>> = {
  retail: 'retail',
  dining: 'dining',
  wellness: 'wellness',
}

/**
 * Página estructural de cada mundo (Fase 0): hero editorial + intro + listado.
 * En Fase 2 evoluciona al sistema completo (hero → intro → listado editorial →
 * detalle → relacionados) con sus animaciones.
 */
export default function World({ pageId }: { pageId: PageId }) {
  const { data: page } = usePage(pageId)
  const venueType = VENUE_TYPE_BY_PAGE[pageId]
  const { data: venues } = useVenues(venueType)
  const { data: events } = useEvents()
  const { data: articles } = useArticles()
  const { data: visitInfo } = useVisitInfo()

  if (!page) return <div className="min-h-svh" />

  const showVenues = venueType && venues && venues.length > 0
  const showEvents = pageId === 'events' && events
  const showArticles = pageId === 'journal' && articles

  return (
    <>
      <Seo title={page.title} description={page.tagline} />

      <section className="relative flex h-[80svh] items-end overflow-hidden">
        {page.hero && (
          <ResponsivePicture
            image={page.hero.imageId}
            alt={page.hero.alt}
            priority
            sizes="100vw"
            className="absolute inset-0 block h-full w-full"
          />
        )}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
        <div className="relative px-(--spacing-gutter) pb-14 text-bone">
          <Text variant="eyebrow" className="!text-bone/70">
            Ánima
          </Text>
          <Text as="h1" variant="display" className="mt-3">
            {page.title}
          </Text>
        </div>
      </section>

      <section className="px-(--spacing-gutter) py-section">
        <div className="grid gap-10 md:grid-cols-12">
          <Text as="h2" variant="title" className="md:col-span-6">
            {page.tagline}
          </Text>
          <div className="space-y-6 md:col-span-4 md:col-start-8">
            {page.intro.map((paragraph) => (
              <Text key={paragraph} variant="lead" className="text-content-muted">
                {paragraph}
              </Text>
            ))}
          </div>
        </div>
      </section>

      {showVenues && (
        <section className="px-(--spacing-gutter) pb-section">
          {venues.map((venue, index) => (
            <article key={venue.id}>
              <AnimatedDivider />
              <div className="grid items-center gap-10 py-14 md:grid-cols-12">
                {venue.hero && (
                  <div className={`md:col-span-5 ${index % 2 === 1 ? 'md:order-2 md:col-start-8' : ''}`}>
                    <ResponsivePicture
                      image={venue.hero.imageId}
                      alt={venue.hero.alt}
                      sizes="(min-width: 768px) 42vw, 100vw"
                      className="block aspect-[4/5] w-full overflow-hidden"
                    />
                  </div>
                )}
                <div className={`md:col-span-5 ${index % 2 === 1 ? 'md:order-1 md:col-start-1' : 'md:col-start-7'}`}>
                  <Text variant="eyebrow">{String(index + 1).padStart(2, '0')}</Text>
                  <Text as="h3" variant="heading" className="mt-3">
                    {venue.name}
                  </Text>
                  <Text variant="lead" className="mt-4 max-w-md text-content-muted">
                    {venue.tagline}
                  </Text>
                  <Text variant="body" className="mt-4 max-w-md text-content-muted">
                    {venue.description}
                  </Text>
                </div>
              </div>
            </article>
          ))}
          <AnimatedDivider />
        </section>
      )}

      {showEvents && (
        <section className="px-(--spacing-gutter) pb-section">
          {events.map((event) => (
            <article key={event.id} className="border-t border-hairline py-12 last:border-b">
              <div className="grid items-center gap-8 md:grid-cols-12">
                <Text variant="eyebrow" className="md:col-span-2">
                  {new Date(event.dateStart).toLocaleDateString('es-MX', { day: 'numeric', month: 'long' })}
                </Text>
                <Text as="h3" variant="heading" className="md:col-span-5">
                  {event.title}
                </Text>
                <Text variant="caption" className="md:col-span-4 md:col-start-9">
                  {event.tagline}
                </Text>
              </div>
            </article>
          ))}
        </section>
      )}

      {showArticles && (
        <section className="px-(--spacing-gutter) pb-section">
          <div className="grid gap-14 md:grid-cols-3">
            {articles.map((article) => (
              <article key={article.id}>
                {article.hero && (
                  <ResponsivePicture
                    image={article.hero.imageId}
                    alt={article.hero.alt}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="block aspect-[4/5] w-full overflow-hidden"
                  />
                )}
                <Text variant="eyebrow" className="mt-6">
                  {article.category}
                </Text>
                <Text as="h3" variant="heading" className="mt-2 text-[clamp(1.25rem,2vw,1.75rem)]">
                  {article.title}
                </Text>
                <Text variant="body" className="mt-3 text-content-muted">
                  {article.excerpt}
                </Text>
              </article>
            ))}
          </div>
        </section>
      )}

      {pageId === 'visit' && visitInfo && <VisitPreview visitInfo={visitInfo} />}
    </>
  )
}
