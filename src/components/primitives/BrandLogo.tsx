/**
 * <BrandLogo /> — Único punto de render del logotipo de Ánima Village.
 *
 * ESTADO: PLACEHOLDER. No existe aún un asset oficial del wordmark en el
 * paquete recibido (se solicitó SVG/AI — ver docs/BRAND-AUDIT.md §20).
 * Mientras llega, renderiza una aproximación tipográfica CLARAMENTE MARCADA
 * como provisional (data-brand-placeholder) — el manual prohíbe recrear el
 * wordmark; esta aproximación existe solo para no romper el layout y DEBE
 * sustituirse por el SVG oficial en public/brand/.
 *
 * Reglas que este componente hace cumplir al llegar el asset (BG p.7, 17, 20):
 *  - área de seguridad = 50% de la altura del logomark (padding integrado)
 *  - solo colores aprobados de la paleta (prop `tone`)
 *  - sin sombras, rotaciones ni deformaciones (no expone transform alguno)
 */
export type BrandLogoTone = 'ink' | 'ivory'
export type BrandLogoVariant = 'wordmark' | 'wordmark-village'

interface BrandLogoProps {
  variant?: BrandLogoVariant
  /** Sin tono explícito hereda currentColor (p. ej. el estado del navbar). */
  tone?: BrandLogoTone
  /** Alto del logo en px (el área de seguridad se añade alrededor). */
  height?: number
  className?: string
}

const OFFICIAL_ASSETS: Record<BrandLogoVariant, string> = {
  wordmark: '/brand/anima-wordmark.svg',
  'wordmark-village': '/brand/anima-wordmark-village.svg',
}

/** true cuando los SVG oficiales ya estén depositados en public/brand/. */
const OFFICIAL_ASSETS_AVAILABLE = false

export function BrandLogo({ variant = 'wordmark-village', tone, height = 22, className }: BrandLogoProps) {
  // Área de seguridad: 50% del logomark por cada lado (BG p.7).
  const safeArea = Math.round(height * 0.5)

  if (OFFICIAL_ASSETS_AVAILABLE) {
    return (
      <span className={className} style={{ display: 'inline-block', padding: safeArea }}>
        <img
          src={OFFICIAL_ASSETS[variant]}
          alt="Ánima Village"
          style={{ height, width: 'auto', filter: tone === 'ivory' ? 'invert(1)' : undefined }}
        />
      </span>
    )
  }

  // PLACEHOLDER tipográfico provisional — sustituir por asset oficial.
  return (
    <span
      data-brand-placeholder="pending-official-svg"
      aria-label="Ánima Village"
      className={className}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: safeArea,
        color:
          tone === 'ivory'
            ? 'var(--color-ivory, #f4efe7)'
            : tone === 'ink'
              ? 'var(--color-ink, #4b3d2a)'
              : 'currentColor',
      }}
    >
      <span
        aria-hidden
        style={{ fontFamily: 'var(--font-display)', fontSize: height, lineHeight: 1, letterSpacing: '0.22em' }}
      >
        ÁNIMA
      </span>
      {variant === 'wordmark-village' && (
        <span
          aria-hidden
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: Math.max(7, Math.round(height * 0.32)),
            letterSpacing: '0.55em',
            marginTop: Math.round(height * 0.28),
            textIndent: '0.55em',
          }}
        >
          VILLAGE
        </span>
      )}
    </span>
  )
}
