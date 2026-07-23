import { m } from 'framer-motion'
import { fadeUp, stagger } from '../../motion/presets'
import { VIEWPORT_ONCE } from '../../motion/tokens'

interface EditorialQuoteProps {
  id?: string
  quote: string
  className?: string
}

/**
 * Pliego de pausa: página marfil casi vacía con una sola frase Cardo en
 * itálica y una línea fina — el silencio como material (el papel del manual).
 */
export function EditorialQuote({ id, quote, className }: EditorialQuoteProps) {
  return (
    <m.section
      id={id}
      className={`flex min-h-[64svh] flex-col items-center justify-center bg-surface px-(--spacing-gutter) py-24 text-center ${className ?? ''}`}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={stagger(0, 0.25)}
    >
      <m.blockquote variants={fadeUp} className="max-w-3xl">
        <p className="font-display text-[clamp(1.5rem,3vw,2.5rem)] italic leading-[1.35] text-content">
          {quote}
        </p>
      </m.blockquote>
      <m.div variants={fadeUp} aria-hidden className="mt-12 h-px w-16 bg-hairline" />
    </m.section>
  )
}
