import { m } from 'framer-motion'
import type { SubBrandType } from '../brand/SubBrandMark'
import { SubBrandMark } from '../brand/SubBrandMark'
import { fadeUp, stagger } from '../../motion/presets'
import { VIEWPORT_ONCE } from '../../motion/tokens'
import { BrandRule } from '../primitives/BrandRule'
import { Text } from '../primitives/Text'

interface BrandedSectionHeaderProps {
  eyebrow: string
  title: string
  /** Frase secundaria en itálica editorial. */
  subtitle?: string
  /** Símbolo-firma discreto junto al encabezado (patrón editorial p.35). */
  signature?: SubBrandType
  className?: string
}

/** Cabecera editorial: rule + eyebrow, título Cardo discreto, firma opcional. */
export function BrandedSectionHeader({ eyebrow, title, subtitle, signature, className }: BrandedSectionHeaderProps) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={stagger(0, 0.1)}
    >
      <m.div variants={fadeUp}>
        <BrandRule label={eyebrow} />
      </m.div>
      <div className="mt-10 flex items-end justify-between gap-8">
        <div>
          <m.div variants={fadeUp}>
            <Text as="h2" variant="title">
              {title}
            </Text>
          </m.div>
          {subtitle && (
            <m.div variants={fadeUp}>
              <Text variant="subtitle" className="mt-3 text-content-muted">
                {subtitle}
              </Text>
            </m.div>
          )}
        </div>
        {signature && (
          <m.div variants={fadeUp} className="hidden shrink-0 pb-1 md:block">
            <SubBrandMark type={signature} size={44} tone="ink" className="opacity-70" />
          </m.div>
        )}
      </div>
    </m.div>
  )
}
