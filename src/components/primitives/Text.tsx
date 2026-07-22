import type { ElementType, PropsWithChildren } from 'react'

type TextVariant = 'display' | 'title' | 'heading' | 'lead' | 'body' | 'caption' | 'eyebrow'

/** Escala tipográfica completa del sistema — ninguna otra parte define tamaños de texto. */
const VARIANTS: Record<TextVariant, string> = {
  display: 'font-display font-light text-[clamp(3.5rem,11vw,10rem)] leading-[0.92] tracking-[-0.02em]',
  title: 'font-display font-light text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[1.02] tracking-[-0.015em]',
  heading: 'font-display font-normal text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.12]',
  lead: 'font-sans font-light text-[clamp(1.125rem,1.7vw,1.4375rem)] leading-[1.6]',
  body: 'font-sans text-[1.0625rem] leading-[1.7]',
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
