import { Fragment, useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { useReducedMotion } from '../../motion/useReducedMotion'

/**
 * PROTOTIPO — Idea ①: "Ribbon" / índice cinético de los mundos.
 *
 * La versión Ánima del marquee de Miami Design District: los nombres de los
 * mundos en una fila de Cardo que se desplaza en función del scroll vertical.
 * NO está en loop automático — si te detienes, se detiene. Cada palabra es un
 * enlace, así que además funciona como índice de navegación.
 *
 * Robusto por construcción: mientras la banda está cerca del viewport, un loop
 * de requestAnimationFrame recalcula la posición desde getBoundingClientRect en
 * VIVO cada frame. No cachea posiciones ni depende de eventos de scroll (que
 * los scrolls programáticos de Lenis / la restauración del navegador no siempre
 * disparan), ni del timing de carga de la tipografía. Por eso no puede quedar
 * "trabado" en la primera carga. Fuera del viewport, el IntersectionObserver
 * detiene el loop y fija el estado límite correcto.
 *
 * El barrido se ancla a la ventana en que la banda está centrada y legible:
 * empieza cuando su borde superior llega al 85% del viewport y termina cuando
 * su borde inferior sube al 15% — para alcanzar a ver todos los mundos.
 */
const WORLDS = [
  { label: 'Discover', to: '/discover' },
  { label: 'Retail', to: '/retail' },
  { label: 'Dining', to: '/dining' },
  { label: 'Art & Culture', to: '/art' },
  { label: 'Wellness', to: '/wellness' },
  { label: 'Nature', to: '/nature' },
  { label: 'Programming', to: '/programming' },
  { label: 'Visit', to: '/visit' },
]

/** Márgenes de la ventana de barrido (fracción del alto del viewport). */
const WINDOW_START = 0.85 // borde superior de la banda en p=0
const WINDOW_END = 0.15 // borde inferior de la banda en p=1

export function WorldRibbon() {
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const rowRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const row = rowRef.current
    if (reducedMotion || !section || !row) return

    // Recalcula la posición desde el layout en vivo — inmune a reflow/timing.
    const apply = () => {
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const topAtStart = vh * WINDOW_START
      const topAtEnd = vh * WINDOW_END - rect.height
      const denom = topAtStart - topAtEnd || 1
      const p = Math.min(1, Math.max(0, (topAtStart - rect.top) / denom))

      const lead = Math.min(80, section.clientWidth * 0.06)
      const travel = Math.max(0, row.scrollWidth - section.clientWidth)
      row.style.transform = `translate3d(${lead - p * (travel + lead * 2)}px, 0, 0)`
    }

    let raf = 0
    let running = false
    const loop = () => {
      apply()
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running) return
      running = true
      loop()
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
      apply() // fija el estado límite (p=0 abajo / p=1 arriba) al salir de vista
    }

    // Solo anima mientras la banda está cerca del viewport.
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), {
      rootMargin: '300px 0px',
    })
    io.observe(section)
    apply() // estado inicial correcto inmediato

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      row.style.transform = ''
    }
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      aria-label="Índice de mundos"
      className={`border-y border-hairline bg-surface py-8 md:py-12 ${
        reducedMotion ? 'overflow-x-auto' : 'overflow-hidden'
      }`}
    >
      <nav
        ref={rowRef}
        data-ribbon-row
        aria-label="Los mundos de Ánima"
        className="flex w-max items-center gap-8 whitespace-nowrap px-(--spacing-gutter) will-change-transform md:gap-14"
      >
        {WORLDS.map((world, index) => (
          <Fragment key={world.to}>
            {index > 0 && (
              <span aria-hidden className="text-[clamp(1rem,2vw,1.75rem)] text-ochre">
                ·
              </span>
            )}
            <Link
              to={world.to}
              className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-none text-content transition-opacity duration-300 hover:opacity-55"
            >
              {world.label}
            </Link>
          </Fragment>
        ))}
      </nav>
    </section>
  )
}
