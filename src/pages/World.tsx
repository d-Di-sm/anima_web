import { Seo } from '../lib/seo'
import { AnimatedDivider } from '../components/primitives/AnimatedDivider'
import { ResponsivePicture } from '../components/primitives/ResponsivePicture'
import { Text } from '../components/primitives/Text'
import { BrandDirectory } from '../components/sections/BrandDirectory'
import { FeaturedExperiences } from '../components/sections/FeaturedExperiences'
import { VisitPreview } from '../components/sections/VisitPreview'
import {
  useArticles,
  useBrands,
  useExperiences,
  useMapPoints,
  usePage,
  usePrograms,
  useVenues,
  useVisitInfo,
} from '../content/hooks'
import type { PageId, VenueType } from '../content/types'

const VENUE_TYPE_BY_PAGE: Partial<Record<PageId, VenueType>> = {
  retail: 'retail',
  dining: 'dining',
  wellness: 'wellness',
}

/**
 * Página estructural de cada mundo: hero editorial + intro + contenido según
 * el mundo (directorio, programación, artículos, experiencias). En Fase 2
 * evoluciona al sistema completo con detalle y relacionados.
 */
export default function World({ pageId }: { pageId: PageId }) {
  const { data: page } = usePage(pageId)
  const venueType = VENUE_TYPE_BY_PAGE[pageId]
  const { data: venues } = useVenues(venueType)
  const { data: brands } = useBrands()
  const { data: programs } = usePrograms()
  const { data: articles } = useArticles()
  const { data: experiences } = useExperiences()
  const { data: visitInfo } = useVisitInfo()
  const { data: mapPoints } = useMapPoints()

  if (!page) return <div className="min-h-svh" />

  const showVenues = venueType && venues && venues.length > 0
  const showDirectory = pageId === 'retail' && brands
  const showPrograms = (pageId === 'events' || pageId === 'wellness') && programs
  const showArticles = pageId === 'journal' && articles
  const showExperiences = pageId === 'discover' && experiences

  const visiblePrograms =
    pageId === 'wellness'
      ? programs?.filter((p) => ['yoga', 'tai-chi', 'breathwork', 'sound-healing'].includes(p.slug))
      : programs

  return (
    <>
      <Seo title={page.title} description={page.tagline} path={`/${page.id === 'events' ? 'programming' : page.id}`} imageId={page.hero?.imageId} />

      <section data-nav-theme="dark" className="relative flex h-[80svh] items-end overflow-hidden">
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
        <div className="relative px-(--spacing-gutter) pb-14 text-ivory">
          <Text variant="eyebrow" className="!text-ivory/70">
            Ánima Village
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

      {showDirectory && <BrandDirectory brands={brands} />}

      {showPrograms && visiblePrograms && (
        <section className="px-(--spacing-gutter) pb-section">
          {visiblePrograms.map((program) => (
            <article key={program.id} className="border-t border-hairline py-10 last:border-b">
              <div className="grid items-baseline gap-6 md:grid-cols-12">
                <Text variant="eyebrow" className="md:col-span-3">
                  {program.schedule}
                </Text>
                <div className="md:col-span-5">
                  <Text as="h3" variant="heading">
                    {program.title}
                  </Text>
                  {program.location && (
                    <Text variant="caption" className="mt-2">
                      {program.location}
                    </Text>
                  )}
                </div>
                <Text variant="caption" className="md:col-span-4 md:col-start-9">
                  {program.tagline}
                </Text>
              </div>
            </article>
          ))}
          <Text variant="caption" className="mt-10 max-w-md">
            Registro y detalles en{' '}
            <a
              href="https://www.instagram.com/animavillagecabo"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-content"
            >
              @animavillagecabo
            </a>
            .
          </Text>
        </section>
      )}

      {showExperiences && <FeaturedExperiences experiences={experiences.filter((e) => e.featured)} />}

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

      {pageId === 'visit' && visitInfo && <VisitPreview visitInfo={visitInfo} mapPoints={mapPoints} />}
    </>
  )
}
