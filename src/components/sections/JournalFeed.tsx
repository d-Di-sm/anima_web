import type { Article } from '../../content/types'
import { LinkCTA } from '../primitives/LinkCTA'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface JournalFeedProps {
  articles: Article[]
}

/** Revista: un artículo dominante y dos acompañantes. Fotografía grande, texto corto. */
export function JournalFeed({ articles }: JournalFeedProps) {
  const [lead, ...rest] = articles
  if (!lead) return null

  return (
    <section className="bg-surface-strong px-(--spacing-gutter) py-section">
      <div className="flex items-end justify-between">
        <div>
          <Text variant="eyebrow">Revista</Text>
          <Text as="h2" variant="title" className="mt-6">
            Historias de Ánima
          </Text>
        </div>
        <LinkCTA to="/journal" className="hidden md:inline-flex">
          Leer todas
        </LinkCTA>
      </div>

      <div className="mt-16 grid gap-14 md:grid-cols-12">
        <article className="group md:col-span-7">
          {lead.hero && (
            <div className="overflow-hidden">
              <ResponsivePicture
                image={lead.hero.imageId}
                alt={lead.hero.alt}
                sizes="(min-width: 768px) 58vw, 100vw"
                className="block aspect-[4/3] w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-brand) group-hover:scale-[1.03]"
              />
            </div>
          )}
          <Text variant="eyebrow" className="mt-8">
            {lead.category}
          </Text>
          <Text as="h3" variant="heading" className="mt-3 max-w-xl">
            {lead.title}
          </Text>
          <Text variant="body" className="mt-4 max-w-lg text-content-muted">
            {lead.excerpt}
          </Text>
        </article>

        <div className="space-y-14 md:col-span-4 md:col-start-9">
          {rest.map((article) => (
            <article key={article.id} className="group">
              {article.hero && (
                <div className="overflow-hidden">
                  <ResponsivePicture
                    image={article.hero.imageId}
                    alt={article.hero.alt}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="block aspect-[4/5] w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-brand) group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <Text variant="eyebrow" className="mt-6">
                {article.category}
              </Text>
              <Text as="h3" variant="heading" className="mt-2 text-[clamp(1.25rem,2vw,1.75rem)]">
                {article.title}
              </Text>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
