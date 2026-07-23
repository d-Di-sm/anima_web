import type { ElementType, PropsWithChildren } from 'react'

type TextVariant =
  | 'display'
  | 'title'
  | 'heading'
  | 'subtitle'
  | 'lead'
  | 'body'
  | 'caption'
  | 'eyebrow'

/**
 * Escala tipográfica oficial (BG p.23-24, traducida a web):
 * Cardo Regular para display/títulos/subtítulos/cuerpo editorial — leading
 * apretado en display (Titles 40/40 → ~1.0) y generoso en cuerpo (9/12 → ~1.33).
 * Cardo Italic para énfasis editorial. Inter para UI y metadata.
 * Titulares discretos: el peso visual lo llevan color, símbolo y fotografía.
 */
const VARIANTS: Record<TextVariant, string> = {
  display: 'font-display font-normal text-[clamp(2.75rem,7vw,6.25rem)] leading-[1.02] tracking-[0]',
  title: 'font-display font-normal text-[clamp(1.875rem,4.2vw,3.5rem)] leading-[1.06]',
  heading: 'font-display font-normal text-[clamp(1.375rem,2.4vw,1.9375rem)] leading-[1.15]',
  /** Subtítulo editorial en itálica (patrón "Exclusive Ánima Village", p.24). */
  subtitle: 'font-display italic text-[clamp(1.125rem,1.8vw,1.4375rem)] leading-[1.35]',
  /** Cuerpo editorial en Cardo (párrafos de intro y frases largas). */
  lead: 'font-display text-[clamp(1.125rem,1.55vw,1.3125rem)] leading-[1.5]',
  body: 'font-sans text-[1rem] leading-[1.65]',
  caption: 'font-sans text-sm leading-normal text-content-muted',
  eyebrow: 'font-sans text-[0.6875rem] font-medium uppercase tracking-[0.3em] text-content-muted',
}

interface TextProps extends PropsWithChildren {
  as?: ElementType
  variant?: TextVariant
  className?: string
}

export function Text({ as: Tag = 'p', variant = 'body', className, children }: TextProps) {
  return <Tag className={`${VARIANTS[variant]} ${className ?? ''}`}>{children}</Tag>
}
