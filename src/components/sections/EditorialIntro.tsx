import { m } from 'framer-motion'
import type { ImageRef } from '../../content/types'
import { fadeUp, imageMask, imageSettle, lineRise, stagger } from '../../motion/presets'
import { PARALLAX_MAX, VIEWPORT_ONCE } from '../../motion/tokens'
import { gsap, useGsapContext } from '../../motion/useGsap'
import { useReducedMotion } from '../../motion/useReducedMotion'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface EditorialIntroProps {
  id?: string
  eyebrow: string
  title: string
  paragraphs: string[]
  image?: ImageRef
}

/**
 * Sección silenciosa: el título sube desde su máscara, los párrafos entran
 * escalonados y la imagen se descubre con clip mientras la escala se asienta.
 * Un único scrub de parallax vertical mínimo sobre la imagen.
 */
export function EditorialIntro({ id, eyebrow, title, paragraphs, image }: EditorialIntroProps) {
  const reducedMotion = useReducedMotion()

  const rootRef = useGsapContext<HTMLElement>(() => {
    gsap.fromTo(
      '[data-intro-parallax]',
      { yPercent: PARALLAX_MAX * 100 * 0.5 },
      {
        yPercent: -PARALLAX_MAX * 100 * 0.5,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
  }, !reducedMotion && Boolean(image))

  return (
    <section ref={rootRef} id={id} className="px-(--spacing-gutter) py-section">
      <div className="grid gap-14 md:grid-cols-12">
        <m.div
          className="md:col-span-5"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={stagger(0, 0.12)}
        >
          <m.div variants={fadeUp}>
            <Text variant="eyebrow">{eyebrow}</Text>
          </m.div>
          <div className="mt-6 overflow-hidden">
            <m.div variants={lineRise}>
              <Text as="h2" variant="title" className="max-w-xl">
                {title}
              </Text>
            </m.div>
          </div>
          <div className="mt-10 max-w-md space-y-6">
            {paragraphs.map((paragraph) => (
              <m.div key={paragraph} variants={fadeUp}>
                <Text variant="lead" className="text-content-muted">
                  {paragraph}
                </Text>
              </m.div>
            ))}
          </div>
        </m.div>
        {image && (
          <div className="md:col-span-6 md:col-start-7">
            <m.div
              className="overflow-hidden"
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={imageMask}
            >
              {/* Capa GSAP (parallax) y capa Framer (settle) separadas. */}
              <div data-intro-parallax className="will-change-transform">
                <m.div variants={imageSettle}>
                  <ResponsivePicture
                    image={image.imageId}
                    alt={image.alt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="block aspect-[3/4] w-full scale-[1.08]"
                  />
                </m.div>
              </div>
            </m.div>
          </div>
        )}
      </div>
    </section>
  )
}
