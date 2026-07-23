/**
 * <SubBrandMark /> — Los cuatro símbolos oficiales de submarca (BG p.8):
 * Wellness (liebre) · Nature (planta) · Art (brochazo) · Community (figuras).
 *
 * ESTADO DEL ASSET: siluetas oficiales EXTRAÍDAS MECÁNICAMENTE del PDF del
 * manual (p.8 a 300 dpi → máscaras alfa en public/brand/symbols/). No hay
 * trazado manual ni formas inventadas; son placeholders de alta fidelidad
 * pendientes del vectorial. ⚠️ Official sub-brand symbols required in SVG
 * (ver docs/PRODUCTION-ASSET-REGISTER.md).
 *
 * Se tintan vía CSS mask + currentColor — el manual aplica los símbolos en
 * cualquier color de la paleta (p.21). Son sellos, no stickers: solo se
 * anima su contenedor (opacidad/posición).
 */
import type { CSSProperties } from 'react'

export type SubBrandType = 'wellness' | 'nature' | 'art' | 'community'

/** Proporciones reales de las siluetas extraídas (ancho/alto). */
const RATIO: Record<SubBrandType, number> = {
  wellness: 292 / 303,
  nature: 205 / 253,
  art: 128 / 316,
  community: 144 / 222,
}

const DEFAULT_LABEL: Record<SubBrandType, string> = {
  wellness: 'Ánima Wellness',
  nature: 'Ánima Nature',
  art: 'Ánima Art',
  community: 'Ánima Community',
}

interface SubBrandMarkProps {
  type: SubBrandType
  /** Alto en px (el ancho se deriva de la proporción oficial). */
  size?: number
  /** Color del sello. Sin especificar hereda currentColor. */
  tone?: 'ink' | 'ivory' | 'current'
  /** true (default): ornamental, aria-hidden. false: requiere ariaLabel. */
  decorative?: boolean
  ariaLabel?: string
  /** Utilidades de posicionamiento del contenedor (ej. "absolute right-8 top-8"). */
  placement?: string
  className?: string
}

export function SubBrandMark({
  type,
  size = 96,
  tone = 'current',
  decorative = true,
  ariaLabel,
  placement,
  className,
}: SubBrandMarkProps) {
  const width = Math.round(size * RATIO[type])
  const maskUrl = `url(/brand/symbols/${type}.png)`
  const style: CSSProperties = {
    width,
    height: size,
    backgroundColor:
      tone === 'ivory' ? 'var(--color-ivory)' : tone === 'ink' ? 'var(--color-ink)' : 'currentColor',
    maskImage: maskUrl,
    WebkitMaskImage: maskUrl,
    maskSize: 'contain',
    WebkitMaskSize: 'contain',
    maskRepeat: 'no-repeat',
    WebkitMaskRepeat: 'no-repeat',
    maskPosition: 'center',
    WebkitMaskPosition: 'center',
  }

  return (
    <span
      data-symbol-placeholder="pending-official-svg"
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : (ariaLabel ?? DEFAULT_LABEL[type])}
      className={`inline-block ${placement ?? ''} ${className ?? ''}`}
      style={style}
    />
  )
}
