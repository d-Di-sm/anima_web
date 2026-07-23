import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useLenis } from '../../app/providers/SmoothScrollProvider'
import { track } from '../../lib/analytics'
import { DUR, EASE } from '../../motion/tokens'
import { BrandLogo } from '../primitives/BrandLogo'
import { useScrollDirection } from '../../motion/useScrollDirection'
import { useSectionTheme } from '../../motion/useSectionTheme'

/**
 * Navegación aprobada (auditoría de marca §C1, opción A): 8 destinos.
 * Architecture salió del navbar (presencia editorial en Discover/Journal/Nature);
 * Community es transversal (Programación/Journal) y el modelo de contenido
 * permite convertirlo en sección propia sin refactor. Journal vive en el menú
 * móvil, el home y el footer. Etiquetas en el idioma del prototipo; i18n Fase 3.
 */
const NAV_ITEMS = [
  { to: '/discover', label: 'Discover' },
  { to: '/retail', label: 'Retail' },
  { to: '/dining', label: 'Dining' },
  { to: '/art', label: 'Art & Culture' },
  { to: '/wellness', label: 'Wellness' },
  { to: '/nature', label: 'Nature' },
  { to: '/programming', label: 'Programming' },
  { to: '/visit', label: 'Visit' },
]

/**
 * Navbar scroll-aware: transparente sobre heros (texto claro u oscuro según
 * la sección), se materializa con blur al hacer scroll, se oculta al bajar y
 * reaparece al subir. El menú móvil bloquea el scroll y es accesible.
 */
export function Navbar() {
  const { direction, y } = useScrollDirection()
  const sectionTheme = useSectionTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const lenis = useLenis()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const solid = y > 24
  const hidden = !menuOpen && direction === 'down' && y > 480
  const lightText = !solid && sectionTheme === 'dark'

  // Cierra el menú al navegar.
  useEffect(() => setMenuOpen(false), [pathname])

  // Bloqueo de scroll + Escape mientras el menú móvil está abierto.
  useEffect(() => {
    if (!menuOpen) return
    lenis?.stop()
    document.documentElement.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen, lenis])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,border-color] duration-500 ease-(--ease-brand) ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          solid && !menuOpen
            ? 'border-b border-hairline bg-surface/80 text-content backdrop-blur-md'
            : lightText && !menuOpen
              ? 'text-ivory'
              : 'text-content'
        }`}
      >
        <nav className="flex items-center justify-between px-(--spacing-gutter) py-5" aria-label="Principal">
          <Link to="/" aria-label="Ánima Village — inicio" className="-m-2">
            <BrandLogo variant="wordmark" height={17} />
          </Link>
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => track('nav_click', { destination: item.to })}
                  className={({ isActive }) =>
                    `group/nav relative pb-1 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.24em] transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 ${
                      isActive ? 'opacity-100' : 'opacity-70'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute bottom-0 left-0 h-px w-full origin-left bg-current transition-transform duration-500 ease-(--ease-brand) ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover/nav:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="-m-3 p-3 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.24em] lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? 'Cerrar' : 'Menú'}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navegación"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DUR.fast, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-center overflow-y-auto bg-surface px-(--spacing-gutter) py-24 lg:hidden"
          >
            <ul className="space-y-1">
              {[...NAV_ITEMS, { to: '/journal', label: 'Journal' }].map((item, index) => (
                <m.li
                  key={item.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: DUR.base, delay: 0.04 * index, ease: EASE }}
                >
                  <NavLink
                    to={item.to}
                    onClick={() => track('nav_click', { destination: item.to, context: 'mobile' })}
                    className={({ isActive }) =>
                      `inline-block py-2 font-display text-4xl leading-tight text-content ${
                        isActive ? '' : 'opacity-70'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </m.li>
              ))}
            </ul>
            <p className="mt-12 font-sans text-[0.6875rem] uppercase tracking-[0.3em] text-content-muted">
              Los Cabos · Baja California Sur
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
