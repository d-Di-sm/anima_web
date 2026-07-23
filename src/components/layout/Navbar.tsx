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
 * Journal vive en el menú móvil, el home y el footer. i18n en Fase 3.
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

/** Umbral de materialización (dirección de arte v2: 80–120 px). */
const SOLID_AT = 96

/**
 * Navbar permanente de tres estados (dirección de arte v2):
 *  1. Sobre el hero, arriba: completamente transparente, texto claro.
 *  2. Al superar ~96 px: marfil + blur ligero + hairline + altura reducida,
 *     tinta café. Transición suave.
 *  3. SIEMPRE visible — nunca se oculta; al volver arriba recupera la
 *     transparencia de forma natural.
 */
export function Navbar() {
  const { y } = useScrollDirection()
  const sectionTheme = useSectionTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const lenis = useLenis()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const solid = y > SOLID_AT
  const lightText = !solid && sectionTheme === 'dark' && !menuOpen

  useEffect(() => setMenuOpen(false), [pathname])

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
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color,backdrop-filter] duration-700 ease-(--ease-brand) ${
          solid && !menuOpen
            ? 'border-b border-hairline bg-surface/85 text-content backdrop-blur-[6px]'
            : `border-b border-transparent bg-transparent ${lightText ? 'text-ivory' : 'text-content'}`
        }`}
      >
        <nav
          aria-label="Principal"
          className={`flex items-center justify-between px-(--spacing-gutter) transition-[padding] duration-700 ease-(--ease-brand) ${
            solid ? 'py-3' : 'py-6'
          }`}
        >
          <Link to="/" aria-label="Ánima Village — inicio" className="-m-2">
            <BrandLogo variant="wordmark" height={16} />
          </Link>
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => track('nav_click', { destination: item.to })}
                  className={({ isActive }) =>
                    `group/nav relative pb-1 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.24em] transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 ${
                      isActive ? 'opacity-100' : 'opacity-75'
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
              Cabo del Sol · Los Cabos
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
