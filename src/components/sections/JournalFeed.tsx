import { m } from 'framer-motion'
import { Link } from 'react-router'
import type { Article } from '../../content/types'
import { track } from '../../lib/analytics'
import { fadeUp, imageMask, imageSettle, stagger } from '../../motion/presets'
import { VIEWPORT_ONCE } from '../../motion/tokens'
import { LinkCTA } from '../primitives/LinkCTA'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface JournalFeedProps {
  articles: Article[]
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })

/** Revista: una historia dominante y dos acompañantes con jerarquías distintas. */
export function JournalFeed({ articles }: JournalFeedProps) {
  const [lead, ...rest] = articles
  if (!lead) return null

  return (
    <section className="bg-surface-strong px-(--spacing-gutter) py-section">
      <m.div
        className="flex items-end justify-between"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={stagger(0, 0.1)}
      >
        <div>
          <m.div variants={fadeUp}>
            <Text variant="eyebrow">Revista</Text>
          </m.div>
          <m.div variants={fadeUp}>
            <Text as="h2" variant="title" className="mt-6">
              Historias de Ánima
            </Text>
          </m.div>
        </div>
        <m.div variants={fadeUp} className="hidden md:block">
          <LinkCTA to="/journal">Leer todas</LinkCTA>
        </m.div>
      </m.div>

      <div className="mt-16 grid gap-14 md:grid-cols-12">
        <m.article
          className="group md:col-span-7"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger(0, 0.15)}
        >
          <Link
            to="/journal"
            onClick={() => track('article_select', { article: lead.slug })}
            className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-content"
          >
            {lead.hero && (
              <m.div className="overflow-hidden" variants={imageMask}>
                <m.div variants={imageSettle}>
                  <ResponsivePicture
                    image={lead.hero.imageId}
                    alt={lead.hero.alt}
                    sizes="(min-width: 768px) 58vw, 100vw"
                    className="block aspect-[4/3] w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-brand) group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </m.div>
              </m.div>
            )}
            <m.div variants={fadeUp}>
              <Text variant="eyebrow" className="mt-8">
                {lead.category} · {formatDate(lead.publishedAt)}
              </Text>
              <Text as="h3" variant="heading" className="mt-3 max-w-xl">
                {lead.title}
              </Text>
              <Text variant="body" className="mt-4 max-w-lg text-content-muted">
                {lead.excerpt}
              </Text>
            </m.div>
          </Link>
        </m.article>

        <div className="space-y-14 md:col-span-4 md:col-start-9">
          {rest.map((article) => (
            <m.article
              key={article.id}
              className="group"
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={stagger(0, 0.12)}
            >
              <Link
                to="/journal"
                onClick={() => track('article_select', { article: article.slug })}
                className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-content"
              >
                {article.hero && (
                  <m.div className="overflow-hidden" variants={imageMask}>
                    <m.div variants={imageSettle}>
                      <ResponsivePicture
                        image={article.hero.imageId}
                        alt={article.hero.alt}
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="block aspect-[4/5] w-full"
                        imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-brand) group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    </m.div>
                  </m.div>
                )}
                <m.div variants={fadeUp}>
                  <Text variant="eyebrow" className="mt-6">
                    {article.category} · {formatDate(article.publishedAt)}
                  </Text>
                  <Text as="h3" variant="heading" className="mt-2 text-[clamp(1.25rem,2vw,1.75rem)]">
                    {article.title}
                  </Text>
                </m.div>
              </Link>
            </m.article>
          ))}
          <div className="md:hidden">
            <LinkCTA to="/journal">Leer todas</LinkCTA>
          </div>
        </div>
      </div>
    </section>
  )
}
