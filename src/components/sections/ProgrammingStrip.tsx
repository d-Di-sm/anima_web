import { m } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import type { Program } from '../../content/types'
import { track } from '../../lib/analytics'
import { fadeUp, stagger } from '../../motion/presets'
import { VIEWPORT_ONCE } from '../../motion/tokens'
import { LinkCTA } from '../primitives/LinkCTA'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface ProgrammingStripProps {
  programs: Program[]
}

/**
 * Community & Programming — la vida pública del Village (MT p.18).
 * Community es hilo transversal, no sección aparte: aquí se manifiesta.
 * Scroller horizontal controlado por el usuario: botones accesibles, teclado,
 * touch, siguiente pieza asomando. Sin autoavance.
 */
export function ProgrammingStrip({ programs }: ProgrammingStripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)

  const measure = useCallback(() => {
    const el = scrollerRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 8)
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 8)
  }, [])

  useEffect(() => {
    measure()
    const el = scrollerRef.current
    if (!el) return
    el.addEventListener('scroll', measure, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      el.removeEventListener('scroll', measure)
      window.removeEventListener('resize', measure)
    }
  }, [measure])

  const scrollByItem = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    const item = el.querySelector('article')
    const amount = (item?.clientWidth ?? el.clientWidth * 0.6) + 24
    el.scrollBy({ left: amount * direction, behavior: 'smooth' })
  }

  return (
    <section className="py-section">
      <m.div
        className="flex items-end justify-between px-(--spacing-gutter)"
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={stagger(0, 0.1)}
      >
        <div>
          <m.div variants={fadeUp}>
            <Text variant="eyebrow">Community & Programming</Text>
          </m.div>
          <m.div variants={fadeUp}>
            {/* Copy oficial (MT p.18). */}
            <Text as="h2" variant="title" className="mt-6">
              People attract people.
            </Text>
          </m.div>
          <m.div variants={fadeUp}>
            <Text variant="lead" className="mt-4 max-w-lg text-content-muted">
              Rituales semanales, mercado orgánico y noches de plaza: la programación acompaña la vida diaria del
              Village.
            </Text>
          </m.div>
        </div>
        <m.div variants={fadeUp} className="hidden items-center gap-6 md:flex">
          <LinkCTA to="/programming">Ver calendario</LinkCTA>
          <div className="flex gap-2" role="group" aria-label="Desplazar programación">
            <button
              type="button"
              onClick={() => scrollByItem(-1)}
              disabled={!canPrev}
              aria-label="Anteriores"
              className="flex h-11 w-11 items-center justify-center border border-hairline transition-opacity duration-300 hover:bg-surface-strong disabled:opacity-30"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByItem(1)}
              disabled={!canNext}
              aria-label="Siguientes"
              className="flex h-11 w-11 items-center justify-center border border-hairline transition-opacity duration-300 hover:bg-surface-strong disabled:opacity-30"
            >
              →
            </button>
          </div>
        </m.div>
      </m.div>

      <div
        ref={scrollerRef}
        className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto px-(--spacing-gutter) pb-6 scroll-pl-(--spacing-gutter) [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        role="region"
        aria-label="Programación del Village — desplázate horizontalmente"
      >
        {programs.map((program) => (
          <article key={program.id} className="group w-[82vw] shrink-0 snap-start md:w-[52vw] lg:w-[38vw]">
            <Link
              to="/programming"
              onClick={() => track('event_select', { program: program.slug })}
              className="block"
            >
              {program.hero && (
                <div className="overflow-hidden">
                  <ResponsivePicture
                    image={program.hero.imageId}
                    alt={program.hero.alt}
                    sizes="(min-width: 1024px) 38vw, (min-width: 768px) 52vw, 82vw"
                    className="block aspect-[16/10] w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-(--ease-brand) group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                </div>
              )}
              <div className="mt-6">
                <Text variant="eyebrow">
                  {program.schedule}
                  {program.location ? ` · ${program.location}` : ''}
                </Text>
                <Text as="h3" variant="heading" className="mt-2">
                  {program.title}
                </Text>
                <Text variant="caption" className="mt-2 max-w-sm">
                  {program.tagline}
                </Text>
              </div>
            </Link>
          </article>
        ))}
      </div>

      <div className="px-(--spacing-gutter)">
        <Text variant="caption" className="max-w-md">
          Registro y detalles en{' '}
          <a
            href="https://www.instagram.com/animavillagecabo"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-content"
          >
            @animavillagecabo
          </a>
          . Algunas sesiones tienen cupo limitado.
        </Text>
        <div className="mt-6 md:hidden">
          <LinkCTA to="/programming">Ver calendario</LinkCTA>
        </div>
      </div>
    </section>
  )
}
