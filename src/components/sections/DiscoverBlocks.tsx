import { Link } from 'react-router'
import type { PageContent } from '../../content/types'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface DiscoverBlocksProps {
  pages: PageContent[]
}

/**
 * Los mundos de Ánima: bloques full-bleed casi a pantalla completa, apilados.
 * Hover: la imagen respira (scale sutil). Fase 1: sticky-stack con ScrollTrigger.
 */
export function DiscoverBlocks({ pages }: DiscoverBlocksProps) {
  return (
    <section aria-label="Explora Ánima">
      {pages.map((page, index) => (
        <Link
          key={page.id}
          to={`/${page.id}`}
          className="group relative block h-[85svh] w-full overflow-hidden"
        >
          {page.hero && (
            <ResponsivePicture
              image={page.hero.imageId}
              alt={page.hero.alt}
              sizes="100vw"
              className="absolute inset-0 block h-full w-full"
              imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-brand) group-hover:scale-[1.04]"
            />
          )}
          <div aria-hidden className="absolute inset-0 bg-ink/25 transition-opacity duration-700 group-hover:bg-ink/15" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-(--spacing-gutter) pb-12 text-bone">
            <div>
              <Text variant="eyebrow" className="!text-bone/70">
                {String(index + 1).padStart(2, '0')}
              </Text>
              <Text as="h3" variant="title" className="mt-3 transition-transform duration-700 ease-(--ease-brand) group-hover:-translate-y-1">
                {page.title}
              </Text>
              <Text variant="lead" className="mt-2 max-w-sm !text-bone/80">
                {page.tagline}
              </Text>
            </div>
            <span
              aria-hidden
              className="hidden pb-3 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.3em] opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:block"
            >
              Explorar →
            </span>
          </div>
        </Link>
      ))}
    </section>
  )
}
