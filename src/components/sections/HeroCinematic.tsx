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
  /** id de la sección a la que baja el indicador de scroll. */
  nextSectionId?: string
}

/**
 * Portada fullscreen. Entrada: la imagen se asienta (escala 1.06→1) mientras
 * título y texto suben escalonados. Scroll (scrub GSAP): parallax ligero,
 * escala casi imperceptible y oscurecimiento progresivo al salir.
 */
export function HeroCinematic({ title, tagline, image, ctaLabel, ctaTo, nextSectionId }: HeroCinematicProps) {
  const reducedMotion = useReducedMotion()
  const lenis = useLenis()

  const rootRef = useGsapContext<HTMLElement>(() => {
    const scrub = { scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom top', scrub: true } }
    gsap.to('[data-hero-media]', { yPercent: 8, scale: 1.05, ease: 'none', ...scrub })
    gsap.to('[data-hero-veil]', { opacity: 0.55, ease: 'none', ...scrub })
    gsap.to('[data-hero-content]', { yPercent: -18, opacity: 0.2, ease: 'none', ...scrub })
  }, !reducedMotion)

  const scrollToNext = () => {
    if (!nextSectionId) return
    const target = document.getElementById(nextSectionId)
    if (!target) return
    if (lenis) lenis.scrollTo(target, { duration: 1.2 })
    else target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section ref={rootRef} data-nav-theme="dark" className="relative h-svh w-full overflow-hidden">
      {/* Capa externa: scrub GSAP (parallax/escala). Capa interna: entrada Framer.
          Nunca las dos librerías sobre el mismo transform. */}
      <div data-hero-media className="absolute inset-0 will-change-transform">
        <m.div
          className="h-full w-full"
          initial={{ scale: 1.06, opacity: 0.65 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: DUR.cinematic, ease: EASE }}
        >
          <ResponsivePicture
            image={image.imageId}
            alt={image.alt}
            priority
            sizes="100vw"
            className="block h-full w-full"
          />
        </m.div>
      </div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
      {/* Velo que oscurece la salida del hero (opacidad animada por scrub). */}
      <div data-hero-veil aria-hidden className="absolute inset-0 bg-ink opacity-0" />

      <m.div
        data-hero-content
        className="absolute inset-x-0 bottom-0 px-(--spacing-gutter) pb-16 text-ivory"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { delayChildren: 0.35, staggerChildren: 0.12 } } }}
      >
        <m.div variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE } } }}>
          <Text variant="eyebrow" className="!text-ivory/70">
            Los Cabos · Baja California Sur
          </Text>
        </m.div>
        <div className="overflow-hidden">
          <m.div variants={{ hidden: { y: '60%', opacity: 0 }, visible: { y: '0%', opacity: 1, transition: { duration: DUR.cinematic, ease: EASE } } }}>
            <Text as="h1" variant="display" className="mt-4">
              {title}
            </Text>
          </m.div>
        </div>
        <m.div
          className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: DUR.slow, ease: EASE } } }}
        >
          <Text variant="lead" className="max-w-md !text-ivory/90">
            {tagline}
          </Text>
          <span onClick={() => track('hero_cta_click', { to: ctaTo })}>
            <LinkCTA to={ctaTo} className="text-ivory">
              {ctaLabel}
            </LinkCTA>
          </span>
        </m.div>
      </m.div>

      {nextSectionId && (
        <m.button
          type="button"
          onClick={scrollToNext}
          aria-label="Bajar a la siguiente sección"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory/70 transition-colors duration-300 hover:text-ivory md:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: DUR.slow, ease: EASE }}
        >
          {/* Indicador estático: nada parpadea ni se repite (regla anti-ruido, MT p.8). */}
          <span aria-hidden className="block h-10 w-px bg-ivory/50" />
          <span className="font-sans text-[0.5625rem] uppercase tracking-[0.3em]">Scroll</span>
        </m.button>
      )}
    </section>
  )
}
