/**
 * Tokens de movimiento de la marca. Ninguna animación usa valores mágicos:
 * todo sale de aquí. Una sola curva de easing para todo el sitio.
 */
export const DUR = {
  fast: 0.3,
  base: 0.6,
  slow: 1.0,
  cinematic: 1.6,
} as const

/** Expo-out suave — la única curva de la marca. */
export const EASE = [0.22, 1, 0.36, 1] as const
export const EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)'
/** Equivalente GSAP más cercano para tweens no ligados a scrub. */
export const EASE_GSAP = 'power3.out'

/** Desplazamiento máximo de entrada (px) — nada "vuela" por la pantalla. */
export const RISE = 24

/** Parallax máximo como fracción de la altura del elemento. */
export const PARALLAX_MAX = 0.08

/** Config estándar de viewport para reveals: una sola vez, un poco antes de entrar. */
export const VIEWPORT_ONCE = { once: true, margin: '0px 0px -12% 0px' } as const
