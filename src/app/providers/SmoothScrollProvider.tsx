import gsap from 'gsap'
import Lenis from 'lenis'
import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react'

const LenisContext = createContext<Lenis | null>(null)

/**
 * Smooth scroll global con Lenis, sincronizado con el ticker de GSAP para que
 * ScrollTrigger (Fase 1) comparta el mismo reloj. Respeta prefers-reduced-motion.
 */
export function SmoothScrollProvider({ children }: PropsWithChildren) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const instance = new Lenis({ lerp: 0.12, smoothWheel: true })
    const update = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)

    return () => {
      gsap.ticker.remove(update)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

/** Instancia de Lenis (o null con reduced-motion). Útil para scrollTo programático. */
export function useLenis(): Lenis | null {
  return useContext(LenisContext)
}
