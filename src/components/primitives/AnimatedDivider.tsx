/**
 * Hairline divisoria. En Fase 1 se anima (se "dibuja" al entrar en viewport
 * con ScrollTrigger); en Fase 0 es estática para mantener el sitio sin
 * animaciones complejas.
 */
export function AnimatedDivider({ className }: { className?: string }) {
  return <div aria-hidden className={`h-px w-full bg-hairline ${className ?? ''}`} />
}
