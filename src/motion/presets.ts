/**
 * Presets de reveal para Framer Motion (entradas discretas al entrar en
 * viewport). La coreografía ligada al scroll (scrub) vive en GSAP — nunca
 * se usan las dos librerías para el mismo efecto.
 */
import type { Variants } from 'framer-motion'
import { DUR, EASE, RISE } from './tokens'

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: RISE },
  visible: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: DUR.slow, ease: EASE } },
}

/** Reveal de texto por bloque: la línea sube desde su propia máscara. */
export const lineRise: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: DUR.slow, ease: EASE } },
}

/** Reveal de imagen: se descubre con máscara mientras la escala se asienta. */
export const imageMask: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0)' },
  visible: { clipPath: 'inset(0 0 0% 0)', transition: { duration: DUR.cinematic, ease: EASE } },
}

export const imageSettle: Variants = {
  hidden: { scale: 1.12 },
  visible: { scale: 1, transition: { duration: DUR.cinematic, ease: EASE } },
}

/** Contenedor que escalona a sus hijos. */
export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  visible: { transition: { delayChildren, staggerChildren } },
})
