import type { PropsWithChildren } from 'react'
import { Link } from 'react-router'

interface LinkCTAProps extends PropsWithChildren {
  to: string
  className?: string
}

/**
 * CTA editorial de la marca: texto en eyebrow + hairline que se dibuja al hover.
 * Nunca botones rellenos ni "pills".
 */
export function LinkCTA({ to, className, children }: LinkCTAProps) {
  return (
    <Link
      to={to}
      className={`group relative inline-flex items-baseline gap-3 pb-1 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.3em] ${className ?? ''}`}
    >
      <span>{children}</span>
      <span aria-hidden className="transition-transform duration-300 ease-(--ease-brand) group-hover:translate-x-1">
        →
      </span>
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-100 bg-current opacity-40 transition-transform duration-500 ease-(--ease-brand) group-hover:scale-x-0"
      />
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform delay-150 duration-500 ease-(--ease-brand) group-hover:origin-left group-hover:scale-x-100"
      />
    </Link>
  )
}
