import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { track } from '../../lib/analytics'
import { SubBrandMark } from '../brand/SubBrandMark'
import { BrandLogo } from '../primitives/BrandLogo'

const NAV_LINKS = [
  { to: '/discover', label: 'Discover' },
  { to: '/retail', label: 'Retail' },
  { to: '/dining', label: 'Dining' },
  { to: '/art', label: 'Art & Culture' },
  { to: '/wellness', label: 'Wellness' },
  { to: '/nature', label: 'Nature' },
  { to: '/programming', label: 'Programming' },
  { to: '/journal', label: 'Journal' },
  { to: '/visit', label: 'Visit' },
]

/**
 * Footer como aplicación física de la marca (BG pp. 31, 37): campo brown,
 * fila de los cuatro símbolos oficiales como motivo, navegación simple en
 * Inter, frase oficial Cardo como cierre y wordmark pequeño al pie.
 * Sin columnas densas; el newsletter es una sola línea.
 */
export function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    track('newsletter_intent')
    setSubscribed(true)
  }

  return (
    <footer className="bg-surface-inverse text-ivory">
      <div className="px-(--spacing-gutter) pt-20 pb-10">
        {/* Motivo: los cuatro sellos de submarca (patrón totes, BG p.31). */}
        <div className="flex items-end justify-center gap-12 md:gap-20" aria-hidden>
          <SubBrandMark type="wellness" size={56} tone="ivory" className="opacity-85" />
          <SubBrandMark type="nature" size={56} tone="ivory" className="opacity-85" />
          <SubBrandMark type="art" size={56} tone="ivory" className="opacity-85" />
          <SubBrandMark type="community" size={56} tone="ivory" className="opacity-85" />
        </div>

        <div aria-hidden className="mx-auto mt-14 h-px w-full bg-ivory/15" />

        {/* Navegación simple + práctica en una banda. */}
        <nav aria-label="Footer" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="inline-block py-1 font-sans text-[0.8125rem] text-ivory/80 transition-colors duration-300 hover:text-ivory"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-8 text-center font-sans text-sm leading-relaxed text-ivory/70">
          Cabo del Sol, Los Cabos, Baja California Sur, México ·{' '}
          <a
            href="https://www.instagram.com/animavillagecabo"
            target="_blank"
            rel="noreferrer"
            className="inline-block py-1 underline decoration-ivory/30 underline-offset-4 transition-colors duration-300 hover:text-ivory"
          >
            @animavillagecabo
          </a>
        </p>

        {/* Newsletter en una línea. */}
        <div className="mx-auto mt-10 max-w-sm">
          {subscribed ? (
            <p className="text-center font-sans text-sm text-ivory/80">Gracias. Nos leemos pronto.</p>
          ) : (
            <form onSubmit={onSubmit} className="flex items-baseline gap-4 border-b border-ivory/25 pb-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Correo electrónico
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="Newsletter — tu correo"
                className="w-full bg-transparent font-sans text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
              />
              <button
                type="submit"
                className="py-2 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.3em] text-ivory/80 transition-colors duration-300 hover:text-ivory"
              >
                Unirme
              </button>
            </form>
          )}
        </div>

        {/* Cierre editorial — frase oficial del especimen Cardo (BG p.23). */}
        <p className="mx-auto mt-16 max-w-md text-center font-display text-[clamp(1.25rem,2vw,1.625rem)] italic leading-[1.35] text-ivory/90">
          From sunrise to sunset, a golden gleam shines on.
        </p>

        <div aria-hidden className="mx-auto mt-16 h-px w-full bg-ivory/15" />

        <div className="mt-6 flex flex-col items-center gap-5 md:flex-row md:justify-between">
          <BrandLogo variant="wordmark-village" tone="ivory" height={15} className="-m-2" />
          <p className="font-sans text-xs text-ivory/50">
            © {new Date().getFullYear()} Ánima Village. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3" role="group" aria-label="Idioma">
              <button type="button" aria-current="true" className="border-b border-ivory px-1 py-2 font-sans text-xs text-ivory">
                ES
              </button>
              <button
                type="button"
                aria-disabled="true"
                title="English — disponible próximamente"
                className="cursor-not-allowed px-1 py-2 font-sans text-xs text-ivory/40"
              >
                EN
              </button>
            </div>
            <span className="font-sans text-xs text-ivory/30" title="Disponible próximamente">
              Aviso de privacidad
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
