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
    ScrollTrigger.refresh()
    return () => {
      lenis.off('scroll', update)
    }
  }, [lenis])
}
