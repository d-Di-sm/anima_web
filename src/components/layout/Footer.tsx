import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { track } from '../../lib/analytics'
import { BrandLogo } from '../primitives/BrandLogo'
import { Text } from '../primitives/Text'
import { AnimatedDivider } from '../primitives/AnimatedDivider'

const EXPLORE_LINKS = [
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
 * Cierre editorial y sitemap. Superficie inversa `ink` — única superficie
 * oscura avalada por el manual para el wordmark (BG p.20).
 */
export function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    // Fase 3: integración real (Sanity / servicio de email). Por ahora solo UI.
    track('newsletter_intent')
    setSubscribed(true)
  }

  return (
    <footer className="bg-surface-inverse text-ivory">
      <div className="px-(--spacing-gutter) pt-24 pb-10">
        <BrandLogo variant="wordmark-village" tone="ivory" height={56} className="-m-7" />

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <Text variant="eyebrow" className="!text-ivory/50">
              Explora
            </Text>
            <ul className="mt-5 space-y-2">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-block py-1 font-sans text-sm text-ivory/80 transition-colors duration-300 hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <Text variant="eyebrow" className="!text-ivory/50">
              Visita
            </Text>
            <p className="mt-5 max-w-xs font-sans text-sm leading-relaxed text-ivory/80">
              Cabo del Sol, Los Cabos
              <br />
              Baja California Sur, México
            </p>
            <a
              href="https://www.instagram.com/animavillagecabo"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block py-1 font-sans text-sm text-ivory/80 transition-colors duration-300 hover:text-ivory"
            >
              @animavillagecabo
            </a>
          </div>

          <div className="md:col-span-5">
            <Text variant="eyebrow" className="!text-ivory/50">
              Newsletter
            </Text>
            {subscribed ? (
              <p className="mt-5 font-sans text-sm text-ivory/80">Gracias. Nos leemos pronto.</p>
            ) : (
              <form onSubmit={onSubmit} className="mt-5 flex max-w-md items-baseline gap-4 border-b border-ivory/30 pb-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Correo electrónico
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Tu correo"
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
        </div>

        <AnimatedDivider className="mt-20 !bg-ivory/15" />
        <div className="flex flex-col gap-4 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-sans text-xs text-ivory/50">
            © {new Date().getFullYear()} Ánima Village. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            {/* Selector de idioma: preparado visualmente; i18n real en Fase 3. */}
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
            <a
              href="https://www.instagram.com/animavillagecabo"
              target="_blank"
              rel="noreferrer"
              className="inline-block py-2 font-sans text-xs text-ivory/50 transition-colors duration-300 hover:text-ivory"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
