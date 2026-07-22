import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { useLenis } from '../../app/providers/SmoothScrollProvider'
import { Footer } from './Footer'
import { Navbar } from './Navbar'

function PageFallback() {
  return <div className="min-h-svh" aria-busy="true" />
}

/** Layout raíz: navbar + página + footer, con scroll al inicio en cada navegación. */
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
      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
