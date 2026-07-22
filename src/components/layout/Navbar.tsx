import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

/** Máximo 8 opciones. Journal vive en el menú móvil, el home y el footer. */
const NAV_ITEMS = [
  { to: '/discover', label: 'Discover' },
  { to: '/retail', label: 'Retail' },
  { to: '/dining', label: 'Dining' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/art', label: 'Art' },
  { to: '/wellness', label: 'Wellness' },
  { to: '/events', label: 'Events' },
  { to: '/visit', label: 'Visit' },
]

/**
 * Navbar transparente y scroll-aware: invisible sobre el hero (texto en
 * mix-blend-difference), se materializa con blur y hairline al hacer scroll.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-(--ease-brand) ${
          scrolled && !menuOpen
            ? 'border-b border-hairline bg-surface/80 text-content backdrop-blur-md'
            : 'mix-blend-difference text-white'
        }`}
      >
        <nav className="flex items-center justify-between px-(--spacing-gutter) py-5" aria-label="Principal">
          <Link to="/" className="font-display text-xl tracking-[0.18em]">
            ÁNIMA
          </Link>
          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `font-sans text-[0.6875rem] font-medium uppercase tracking-[0.24em] transition-opacity duration-300 hover:opacity-100 ${
                      isActive ? 'opacity-100' : 'opacity-70'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.24em] lg:hidden"
            aria-expanded={menuOpen}
          >
            {menuOpen ? 'Cerrar' : 'Menú'}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-surface px-(--spacing-gutter) lg:hidden"
          >
            <ul className="space-y-2">
              {[...NAV_ITEMS, { to: '/journal', label: 'Journal' }].map((item, index) => (
                <motion.li
                  key={item.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05 * index, ease: [0.22, 1, 0.36, 1] }}
                >
                  <NavLink to={item.to} className="font-display text-4xl leading-[1.25] text-content">
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
