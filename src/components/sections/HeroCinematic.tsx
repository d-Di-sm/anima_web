import { m } from 'framer-motion'
import type { ImageRef } from '../../content/types'
import { track } from '../../lib/analytics'
import { DUR, EASE } from '../../motion/tokens'
import { gsap, useGsapContext } from '../../motion/useGsap'
import { useReducedMotion } from '../../motion/useReducedMotion'
import { useLenis } from '../../app/providers/SmoothScrollProvider'
import { LinkCTA } from '../primitives/LinkCTA'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface HeroCinematicProps {
  title: string
  tagline: string
  image: ImageRef
  ctaLabel: string
  ctaTo: string
  nextSectionId?: string
}

/**
 * Hero portada (dirección de arte v2): la fotografía a pantalla completa hace
 * todo el trabajo. Solo logo (en la navbar transparente), UNA frase discreta,
 * un CTA y el indicador. Scrim mínimo en el tercio inferior — sin velos
 * pesados: se confía en la imagen. Contemplativo, ritmo lento.
 */
export function HeroCinematic({ title, tagline, image, ctaLabel, ctaTo, nextSectionId }: HeroCinematicProps) {
  const reducedMotion = useReducedMotion()
  const lenis = useLenis()

  const rootRef = useGsapContext<HTMLElement>(() => {
    gsap.to('[data-hero-media]', {
      yPercent: 7,
      ease: 'none',
      scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true },
    })
  }, !reducedMotion)

  const scrollToNext = () => {
    if (!nextSectionId) return
    const target = document.getElementById(nextSectionId)
    if (!target) return
    if (lenis) lenis.scrollTo(target, { duration: 1.4 })
    else target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section ref={rootRef} data-nav-theme="dark" className="relative h-svh w-full overflow-hidden">
      <div data-hero-media className="absolute -inset-y-[4%] inset-x-0 will-change-transform">
        <m.div
          className="h-full w-full"
          initial={{ opacity: 0, scale: 1.045 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
        >
          <ResponsivePicture
            image={image.imageId}
            alt={image.alt}
            priority
            sizes="100vw"
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        </m.div>
      </div>

      {/* Protección mínima de lectura: solo el tercio inferior, muy ligera. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/30 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-(--spacing-gutter) pb-12 text-ivory">
        <m.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { delayChildren: 0.9, staggerChildren: 0.2 } } }}
          className="max-w-lg"
        >
          <m.div variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE } } }}>
            <span className="font-sans text-[0.625rem] font-medium uppercase tracking-[0.3em] text-ivory/80">
              Cabo del Sol · Los Cabos
            </span>
          </m.div>
          <m.div variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE } } }}>
            <span className="sr-only">{title} — </span>
            <Text as="h1" variant="title" className="mt-4 !text-[clamp(1.625rem,2.8vw,2.625rem)]">
              {tagline}
            </Text>
          </m.div>
          <m.div
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: DUR.slow, ease: EASE } } }}
            className="mt-8"
            onClick={() => track('hero_cta_click', { to: ctaTo })}
          >
            <LinkCTA to={ctaTo} className="text-ivory">
              {ctaLabel}
            </LinkCTA>
          </m.div>
        </m.div>

        {nextSectionId && (
          <m.button
            type="button"
            onClick={scrollToNext}
            aria-label="Bajar a la siguiente sección"
            className="hidden flex-col items-center gap-2 pb-1 text-ivory/70 transition-colors duration-300 hover:text-ivory md:flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: DUR.slow, ease: EASE }}
          >
            <span aria-hidden className="block h-10 w-px bg-ivory/50" />
            <span className="font-sans text-[0.5625rem] uppercase tracking-[0.3em]">Scroll</span>
          </m.button>
        )}
      </div>
    </section>
  )
}
