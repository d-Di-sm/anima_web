import { m } from 'framer-motion'
import { Link } from 'react-router'
import type { PageContent } from '../../content/types'
import { track } from '../../lib/analytics'
import { fadeUp, stagger } from '../../motion/presets'
import { VIEWPORT_ONCE } from '../../motion/tokens'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface DiscoverBlocksProps {
  pages: PageContent[]
}

/**
 * Los mundos de Ánima como sticky-stack: en desktop cada panel se queda fijo
 * mientras el siguiente lo cubre — la transición entre categorías es el propio
 * scroll nativo (sin scroll-jacking, funciona igual con trackpad, rueda y
 * touch). En móvil es una secuencia vertical natural sin sticky.
 */
export function DiscoverBlocks({ pages }: DiscoverBlocksProps) {
  return (
    <section aria-label="Explora Ánima">
      {pages.map((page, index) => (
        <div key={page.id} className="h-[72svh] md:sticky md:top-0 md:h-svh">
          <Link
            to={`/${page.id}`}
            onClick={() => track('world_select', { world: page.id })}
            className="group relative block h-full w-full overflow-hidden"
          >
            {page.hero && (
              <ResponsivePicture
                image={page.hero.imageId}
                alt={page.hero.alt}
                sizes="100vw"
                className="absolute inset-0 block h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-brand) group-hover:scale-[1.04] motion-reduce:transition-none"
              />
            )}
            <div
              aria-hidden
              className="absolute inset-0 bg-ink/30 transition-opacity duration-700 group-hover:bg-ink/20"
            />
            <m.div
              className="absolute inset-x-0 bottom-0 flex items-end justify-between px-(--spacing-gutter) pb-12 text-ivory"
              initial="hidden"
              whileInView="visible"
              viewport={{ ...VIEWPORT_ONCE, margin: '0px 0px -20% 0px' }}
              variants={stagger(0, 0.08)}
            >
              <div>
                <m.div variants={fadeUp}>
                  <Text variant="eyebrow" className="!text-ivory/70">
                    {String(index + 1).padStart(2, '0')} — Explora
                  </Text>
                </m.div>
                <m.div variants={fadeUp}>
                  <Text as="h3" variant="title" className="mt-3">
                    {page.title}
                  </Text>
                </m.div>
                <m.div variants={fadeUp}>
                  <Text variant="lead" className="mt-2 max-w-sm !text-ivory/80">
                    {page.tagline}
                  </Text>
                </m.div>
              </div>
              <span
                aria-hidden
                className="hidden pb-3 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.3em] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 md:block"
              >
                Explorar →
              </span>
            </m.div>
          </Link>
        </div>
      ))}
    </section>
  )
}
