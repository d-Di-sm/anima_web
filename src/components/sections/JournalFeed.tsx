import { m } from 'framer-motion'
import { Link } from 'react-router'
import type { Article } from '../../content/types'
import { track } from '../../lib/analytics'
import { fadeUp, stagger } from '../../motion/presets'
import { VIEWPORT_ONCE } from '../../motion/tokens'
import { BrandedSectionHeader } from '../editorial/BrandedSectionHeader'
import { BrandRule } from '../primitives/BrandRule'
import { LinkCTA } from '../primitives/LinkCTA'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface JournalFeedProps {
  articles: Article[]
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })

/**
 * Journal como revista de Ánima (aplicaciones editoriales, BG pp. 34-36):
 * marfil, líneas finas, titulares Cardo discretos, proporciones fotográficas
 * variadas, bloques rectangulares asimétricos — sin cards homogéneas.
 * El brochazo de Art firma la cabecera (patrón p.35).
 */
export function JournalFeed({ articles }: JournalFeedProps) {
  const [lead, second, third] = articles
  if (!lead) return null

  return (
    <section className="bg-surface px-(--spacing-gutter) py-section">
      <BrandedSectionHeader eyebrow="Journal" title="Historias de Ánima" signature="art" />

      <div className="mt-16 grid gap-x-14 gap-y-16 md:grid-cols-12">
        {/* Historia principal — fotografía ancha 16:10. */}
        <m.article
          className="group md:col-span-8"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger(0, 0.12)}
        >
          <Link
            to="/journal"
            onClick={() => track('article_select', { article: lead.slug })}
            className="block"
          >
            {lead.hero && (
              <m.div variants={fadeUp} className="overflow-hidden">
                <ResponsivePicture
                  image={lead.hero.imageId}
                  alt={lead.hero.alt}
                  sizes="(min-width: 768px) 62vw, 100vw"
                  className="block aspect-[16/10] w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-[1.4s] ease-(--ease-brand) group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </m.div>
            )}
            <m.div variants={fadeUp} className="mt-7 max-w-xl">
              <span className="font-sans text-[0.625rem] font-medium uppercase tracking-[0.28em] text-content-muted">
                {lead.category} · {formatDate(lead.publishedAt)}
              </span>
              <Text as="h3" variant="heading" className="mt-3">
                {lead.title}
              </Text>
              <Text variant="body" className="mt-3 text-content-muted">
                {lead.excerpt}
              </Text>
            </m.div>
          </Link>
        </m.article>

        {/* Historia secundaria — vertical 4:5, columna angosta. */}
        {second && (
          <m.article
            className="group md:col-span-4"
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={stagger(0.1, 0.12)}
          >
            <Link
              to="/journal"
              onClick={() => track('article_select', { article: second.slug })}
              className="block"
            >
              {second.hero && (
                <m.div variants={fadeUp} className="overflow-hidden">
                  <ResponsivePicture
                    image={second.hero.imageId}
                    alt={second.hero.alt}
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="block aspect-[4/5] w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1.4s] ease-(--ease-brand) group-hover:scale-[1.02] motion-reduce:transition-none"
                  />
                </m.div>
              )}
              <m.div variants={fadeUp} className="mt-7">
                <span className="font-sans text-[0.625rem] font-medium uppercase tracking-[0.28em] text-content-muted">
                  {second.category} · {formatDate(second.publishedAt)}
                </span>
                <Text as="h3" variant="heading" className="mt-3 !text-[clamp(1.1875rem,1.8vw,1.5rem)]">
                  {second.title}
                </Text>
              </m.div>
            </Link>
          </m.article>
        )}

        {/* Tercera historia — bloque tipográfico sin fotografía, sobre rule. */}
        {third && (
          <m.article
            className="group md:col-span-12"
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={stagger(0, 0.1)}
          >
            <m.div variants={fadeUp}>
              <BrandRule />
            </m.div>
            <Link
              to="/journal"
              onClick={() => track('article_select', { article: third.slug })}
              className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
            >
              <m.span
                variants={fadeUp}
                className="font-sans text-[0.625rem] font-medium uppercase tracking-[0.28em] text-content-muted md:col-span-3"
              >
                {third.category} · {formatDate(third.publishedAt)}
              </m.span>
              <m.div variants={fadeUp} className="md:col-span-5">
                <Text as="h3" variant="heading">
                  {third.title}
                </Text>
              </m.div>
              <m.div variants={fadeUp} className="md:col-span-4">
                <Text variant="caption">{third.excerpt}</Text>
              </m.div>
            </Link>
            <m.div variants={fadeUp}>
              <BrandRule />
            </m.div>
          </m.article>
        )}
      </div>

      <div className="mt-14">
        <LinkCTA to="/journal">Leer todas</LinkCTA>
      </div>
    </section>
  )
}
