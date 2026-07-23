import { m } from 'framer-motion'
import { Link } from 'react-router'
import type { Experience } from '../../content/types'
import { track } from '../../lib/analytics'
import { fadeUp, stagger } from '../../motion/presets'
import { VIEWPORT_ONCE } from '../../motion/tokens'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface FeaturedExperiencesProps {
  experiences: Experience[]
}

/**
 * Maneras de vivir Ánima. Scroller horizontal controlado por el usuario
 * (scroll/drag/teclado, sin autoavance) con el siguiente elemento asomando
 * para sugerir continuidad. Piezas editoriales, sin marco de tarjeta.
 */
export function FeaturedExperiences({ experiences }: FeaturedExperiencesProps) {
  return (
    <section className="py-section">
      <m.div
        className="px-(--spacing-gutter)"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={stagger(0, 0.1)}
      >
        <m.div variants={fadeUp}>
          <Text variant="eyebrow">Experiencias</Text>
        </m.div>
        <m.div variants={fadeUp}>
          <Text as="h2" variant="title" className="mt-6 max-w-2xl">
            No vengas a comprar. Ven a quedarte.
          </Text>
        </m.div>
      </m.div>

      <div
        className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto px-(--spacing-gutter) pb-6 scroll-pl-(--spacing-gutter) [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        role="region"
        aria-label="Experiencias destacadas — desplázate horizontalmente"
      >
        {experiences.map((experience, index) => (
          <m.article
            key={experience.id}
            className="group w-[78vw] shrink-0 snap-start md:w-[42vw] lg:w-[30vw]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '0px -8% 0px 0px' }}
            variants={fadeUp}
            transition={{ delay: Math.min(index * 0.06, 0.3) }}
          >
            <Link
              to="/discover"
              onClick={() => track('experience_open', { experience: experience.slug })}
              className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-content"
            >
              {experience.hero && (
                <div className="overflow-hidden">
                  <ResponsivePicture
                    image={experience.hero.imageId}
                    alt={experience.hero.alt}
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 42vw, 78vw"
                    className="block aspect-[3/4] w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-brand) group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </div>
              )}
              <div className="mt-6">
                <Text variant="eyebrow">
                  {String(index + 1).padStart(2, '0')} · {experience.moment}
                </Text>
                <Text as="h3" variant="heading" className="mt-2">
                  {experience.title}
                </Text>
                <Text variant="caption" className="mt-2 max-w-xs">
                  {experience.tagline}
                </Text>
              </div>
            </Link>
          </m.article>
        ))}
      </div>
    </section>
  )
}
