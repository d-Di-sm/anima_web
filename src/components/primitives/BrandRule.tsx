/**
 * Línea fina como estructura (retícula visible del manual: cabeceras y pies
 * de página, revistas p.34). Opcionalmente lleva una etiqueta de metadata
 * en Inter, alineada al patrón editorial "eyebrow sobre rule".
 */
interface BrandRuleProps {
  label?: string
  /** Etiqueta secundaria alineada a la derecha (ej. paginación, fecha). */
  aside?: string
  className?: string
}

export function BrandRule({ label, aside, className }: BrandRuleProps) {
  if (!label && !aside) {
    return <div aria-hidden className={`h-px w-full bg-hairline ${className ?? ''}`} />
  }
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between pb-2">
        {label && (
          <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.3em] text-content-muted">
            {label}
          </span>
        )}
        {aside && (
          <span className="font-sans text-[0.6875rem] uppercase tracking-[0.2em] text-content-muted">{aside}</span>
        )}
      </div>
      <div aria-hidden className="h-px w-full bg-hairline" />
    </div>
  )
}
