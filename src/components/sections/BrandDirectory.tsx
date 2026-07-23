import { m } from 'framer-motion'
import type { Brand } from '../../content/types'
import { fadeUp, stagger } from '../../motion/presets'
import { VIEWPORT_ONCE } from '../../motion/tokens'
import { AnimatedDivider } from '../primitives/AnimatedDivider'
import { Text } from '../primitives/Text'

interface BrandDirectoryProps {
  brands: Brand[]
}

/**
 * Directorio tipográfico de marcas — sin tarjetas ni logos (los logos de
 * marca requieren assets oficiales de cada tenant, MT p.12).
 * SOLO muestra estados verificados: open / temporarilyFeatured / comingSoon.
 * Los registros `unverified` nunca llegan a la UI pública
 * (docs/BRAND-DIRECTORY-VERIFICATION.md).
 */
/** Un pop-up solo es visible dentro de su ventana de vigencia (validFrom/validUntil). */
const isCurrentlyValid = (brand: Brand): boolean => {
  const now = Date.now()
  if (brand.meta.validFrom && now < Date.parse(brand.meta.validFrom)) return false
  if (brand.meta.validUntil && now > Date.parse(brand.meta.validUntil)) return false
  return true
}

export function BrandDirectory({ brands }: BrandDirectoryProps) {
  const open = brands.filter(
    (b) => b.status === 'open' || (b.status === 'temporarilyFeatured' && isCurrentlyValid(b)),
  )
  const comingSoon = brands.filter((b) => b.status === 'comingSoon')

  if (open.length === 0) return null

  return (
    <section className="px-(--spacing-gutter) pb-section">
      <AnimatedDivider />
      <m.div initial="hidden" whileInView="visible" viewport={VIEWPORT_ONCE} variants={stagger(0, 0.08)}>
        <m.div variants={fadeUp}>
          <Text variant="eyebrow" className="mt-14">
            Ya abiertas
          </Text>
        </m.div>
        <m.ul variants={fadeUp} className="mt-8 flex max-w-5xl flex-wrap gap-x-10 gap-y-4">
          {open.map((brand) => (
            <li key={brand.id} className="font-display text-[clamp(1.25rem,2.2vw,1.875rem)] leading-snug">
              {brand.name}
              {brand.firstInMexico && (
                <span className="ml-2 align-middle font-sans text-[0.5625rem] uppercase tracking-[0.24em] text-content-muted">
                  Primera en México
                </span>
              )}
              {brand.status === 'temporarilyFeatured' && (
                <span className="ml-2 align-middle font-sans text-[0.5625rem] uppercase tracking-[0.24em] text-content-muted">
                  Pop-up
                </span>
              )}
            </li>
          ))}
        </m.ul>

        {comingSoon.length > 0 && (
          <>
            <m.div variants={fadeUp}>
              <Text variant="eyebrow" className="mt-16">
                Próximamente
              </Text>
            </m.div>
            <m.ul variants={fadeUp} className="mt-6 flex max-w-4xl flex-wrap gap-x-8 gap-y-3">
              {comingSoon.map((brand) => (
                <li key={brand.id} className="font-display text-[clamp(1.0625rem,1.6vw,1.375rem)] text-content-muted">
                  {brand.name}
                </li>
              ))}
            </m.ul>
          </>
        )}
        <m.div variants={fadeUp}>
          <Text variant="caption" className="mt-12 max-w-md">
            Cerca de ochenta espacios de retail, gastronomía y lifestyle forman el Village. El directorio se
            actualiza conforme abren nuevas tiendas.
          </Text>
        </m.div>
      </m.div>
    </section>
  )
}
