import type { Experience } from '../../content/types'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface FeaturedExperiencesProps {
  experiences: Experience[]
}

/**
 * Scroller horizontal editorial: piezas de 70vh sin marco de tarjeta.
 * Fase 0: scroll nativo con snap. Fase 1: drag + scrub con GSAP.
 */
export function FeaturedExperiences({ experiences }: FeaturedExperiencesProps) {
  return (
    <section className="py-section">
      <div className="px-(--spacing-gutter)">
        <Text variant="eyebrow">Experiencias</Text>
        <Text as="h2" variant="title" className="mt-6 max-w-2xl">
          No vengas a comprar. Ven a quedarte.
        </Text>
      </div>

      <div className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto px-(--spacing-gutter) pb-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {experiences.map((experience, index) => (
          <article
            key={experience.id}
            className="group w-[78vw] shrink-0 snap-start md:w-[42vw] lg:w-[32vw]"
          >
            {experience.hero && (
              <div className="overflow-hidden">
                <ResponsivePicture
                  image={experience.hero.imageId}
                  alt={experience.hero.alt}
                  sizes="(min-width: 1024px) 32vw, (min-width: 768px) 42vw, 78vw"
                  className="block aspect-[3/4] w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-brand) group-hover:scale-[1.04]"
                />
              </div>
            )}
            <div className="mt-6">
              <Text variant="eyebrow">{String(index + 1).padStart(2, '0')}</Text>
              <Text as="h3" variant="heading" className="mt-2">
                {experience.title}
              </Text>
              <Text variant="caption" className="mt-2 max-w-xs">
                {experience.tagline}
              </Text>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
