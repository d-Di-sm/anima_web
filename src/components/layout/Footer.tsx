import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { Text } from '../primitives/Text'
import { AnimatedDivider } from '../primitives/AnimatedDivider'

const EXPLORE_LINKS = [
  { to: '/discover', label: 'Discover' },
  { to: '/retail', label: 'Retail' },
  { to: '/dining', label: 'Dining' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/art', label: 'Art' },
  { to: '/wellness', label: 'Wellness' },
  { to: '/events', label: 'Events' },
  { to: '/journal', label: 'Journal' },
  { to: '/visit', label: 'Visit' },
]

export function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    // Fase 3: integración real (Sanity / servicio de email). Por ahora solo UI.
    setSubscribed(true)
  }

  return (
    <footer className="bg-ink text-bone">
      <div className="px-(--spacing-gutter) pt-24 pb-10">
        <p className="font-display text-[clamp(4rem,16vw,15rem)] leading-none tracking-[0.08em] select-none">
          ÁNIMA
        </p>

        <div className="mt-20 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-3">
            <Text variant="eyebrow" className="!text-bone/50">
              Explora
            </Text>
            <ul className="mt-5 space-y-2">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="font-sans text-sm text-bone/80 transition-colors duration-300 hover:text-bone"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <Text variant="eyebrow" className="!text-bone/50">
              Visita
            </Text>
            <p className="mt-5 max-w-xs font-sans text-sm leading-relaxed text-bone/80">
              Corredor Turístico, Los Cabos
              <br />
              Baja California Sur, México
            </p>
            <a
              href="mailto:hola@animaloscabos.com"
              className="mt-4 inline-block font-sans text-sm text-bone/80 transition-colors duration-300 hover:text-bone"
            >
              hola@animaloscabos.com
            </a>
          </div>

          <div className="md:col-span-5">
            <Text variant="eyebrow" className="!text-bone/50">
              Newsletter
            </Text>
            {subscribed ? (
              <p className="mt-5 font-sans text-sm text-bone/80">
                Gracias. Nos leemos pronto.
              </p>
            ) : (
              <form onSubmit={onSubmit} className="mt-5 flex max-w-md items-baseline gap-4 border-b border-bone/30 pb-2">
                <label htmlFor="newsletter-email" className="sr-only">
                  Correo electrónico
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="Tu correo"
                  className="w-full bg-transparent font-sans text-sm text-bone placeholder:text-bone/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.3em] text-bone/80 transition-colors duration-300 hover:text-bone"
                >
                  Unirme
                </button>
              </form>
            )}
          </div>
        </div>

        <AnimatedDivider className="mt-20 !bg-bone/15" />
        <div className="flex flex-col gap-3 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="font-sans text-xs text-bone/50">
            © {new Date().getFullYear()} Ánima Los Cabos. Todos los derechos reservados.
          </p>
          <a
            href="https://www.instagram.com/animaloscabos"
            target="_blank"
            rel="noreferrer"
            className="font-sans text-xs text-bone/50 transition-colors duration-300 hover:text-bone"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  )
}
