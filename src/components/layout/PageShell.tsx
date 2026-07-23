import { m } from 'framer-motion'
import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useLenis } from '../../app/providers/SmoothScrollProvider'
import { DUR, EASE } from '../../motion/tokens'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

function PageFallback() {
  return <div className="min-h-svh" aria-busy="true" />
}

/**
 * Layout raíz. Transición de página sencilla (fade-in del contenido entrante,
 * sin exit para no pelear con Suspense/lazy ni con la navegación del
 * navegador) + scroll al inicio en cada ruta.
 */
export function PageShell() {
  const { pathname } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, lenis])

  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />
      <m.main
        key={pathname}
        className="flex-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DUR.base, ease: EASE }}
      >
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </m.main>
      <Footer />
    </div>
  )
}
