import { useEffect, useState } from 'react'

interface ScrollState {
  direction: 'up' | 'down'
  y: number
}

/** Dirección de scroll con umbral anti-jitter. Un solo listener pasivo. */
export function useScrollDirection(threshold = 8): ScrollState {
  const [state, setState] = useState<ScrollState>({ direction: 'up', y: 0 })

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = window.scrollY
        const delta = y - lastY
        if (Math.abs(delta) >= threshold) {
          setState({ direction: delta > 0 ? 'down' : 'up', y })
          lastY = y
        } else {
          setState((prev) => (prev.y === y ? prev : { ...prev, y }))
        }
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [threshold])

  return state
}
