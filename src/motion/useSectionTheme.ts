import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'

/**
 * Contraste automático del navbar: devuelve 'dark' cuando bajo la barra hay
 * una sección marcada con `data-nav-theme="dark"` (heros con imagen).
 * Observa mutaciones porque las páginas lazy montan su hero de forma asíncrona.
 */
export function useSectionTheme(sampleY = 60): 'dark' | 'light' {
  const { pathname } = useLocation()
  const [theme, setTheme] = useState<'dark' | 'light'>('light')

  useEffect(() => {
    let frame = 0
    const measure = () => {
      let dark = false
      for (const el of document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]')) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= sampleY && rect.bottom >= sampleY) {
          dark = true
          break
        }
      }
      setTheme(dark ? 'dark' : 'light')
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    const observer = new MutationObserver(schedule)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      observer.disconnect()
    }
  }, [pathname, sampleY])

  return theme
}
