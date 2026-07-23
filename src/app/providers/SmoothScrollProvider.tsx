import Lenis from 'lenis'
import { createContext, useContext, useEffect, useState, type PropsWithChildren } from 'react'

const LenisContext = createContext<Lenis | null>(null)

/**
 * Smooth scroll global con Lenis sobre su propio requestAnimationFrame —
 * GSAP ya no vive en el bundle inicial; las páginas que usan ScrollTrigger
 * lo sincronizan con useScrollTriggerSync (src/motion/useGsap.ts).
 * Respeta prefers-reduced-motion (no se instancia).
 */
export function SmoothScrollProvider({ children }: PropsWithChildren) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const instance = new Lenis({ lerp: 0.12, smoothWheel: true })
    let frame = requestAnimationFrame(function loop(time) {
      instance.raf(time)
      frame = requestAnimationFrame(loop)
    })
    setLenis(instance)

    return () => {
      cancelAnimationFrame(frame)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

/** Instancia de Lenis (o null con reduced-motion). scrollTo, stop/start, etc. */
export function useLenis(): Lenis | null {
  return useContext(LenisContext)
}
