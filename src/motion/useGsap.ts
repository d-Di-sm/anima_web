/**
 * Punto único de entrada a GSAP/ScrollTrigger. Vive en el chunk de la página
 * que lo usa (no en el bundle inicial). Registra el plugin una sola vez y
 * ofrece un contexto con limpieza automática al desmontar.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react'
import type Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

/**
 * Ejecuta `setup` dentro de un gsap.context scopeado al ref devuelto.
 * Todo tween/ScrollTrigger creado dentro se revierte solo al desmontar
 * (sin listeners huérfanos). Con `enabled: false` (reduced motion) no crea nada.
 */
export function useGsapContext<T extends HTMLElement = HTMLDivElement>(
  setup: () => void,
  enabled = true,
): RefObject<T | null> {
  const rootRef = useRef<T>(null)
  const setupRef = useRef(setup)
  setupRef.current = setup

  useLayoutEffect(() => {
    if (!enabled || !rootRef.current) return
    const ctx = gsap.context(() => setupRef.current(), rootRef)
    return () => ctx.revert()
  }, [enabled])

  return rootRef
}

/** Sincroniza Lenis con ScrollTrigger (una vez por página que use scrub). */
export function useScrollTriggerSync(lenis: Lenis | null): void {
  useEffect(() => {
    if (!lenis) return
    const update = () => ScrollTrigger.update()
    lenis.on('scroll', update)

    // Recalcula las posiciones de los triggers cuando el layout se asienta.
    // Clave en la PRIMERA carga: la tipografía (Cardo) llega de forma
    // asíncrona y su reflow cambia la altura de los títulos grandes, corriendo
    // el documento. Sin este refresh los triggers quedan con posiciones
    // obsoletas y el scrub se ve "trabado" (congelado fuera de rango).
    // Las imágenes no desplazan (reservan su espacio vía width/height).
    const refresh = () => ScrollTrigger.refresh()
    refresh()
    let cancelled = false
    // rAF tras fonts.ready: garantiza leer el layout ya reflowed con Cardo.
    document.fonts?.ready.then(() => {
      requestAnimationFrame(() => {
        if (!cancelled) refresh()
      })
    })
    window.addEventListener('load', refresh)

    return () => {
      cancelled = true
      lenis.off('scroll', update)
      window.removeEventListener('load', refresh)
    }
  }, [lenis])
}
