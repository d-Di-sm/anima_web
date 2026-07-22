import type { ImageRef } from '../../content/types'
import { ResponsivePicture } from '../../components/primitives/ResponsivePicture'

type MapRenderer = 'image' | 'scene'

/**
 * Abstracción del mapa. Hoy renderiza una imagen; en Fase 4 `scene` montará el
 * modelo 3D (React Three Fiber, cargado lazy) SIN cambiar la API de este
 * componente ni la UI que lo consume. Cambiar de renderer = VITE_MAP_RENDERER.
 */
const ACTIVE_RENDERER = (import.meta.env.VITE_MAP_RENDERER ?? 'image') as MapRenderer

interface MapPreviewProps {
  image?: ImageRef
  className?: string
}

export function MapPreview({ image, className }: MapPreviewProps) {
  if (ACTIVE_RENDERER === 'scene') {
    // Fase 4: return <MapScene /> — R3F en chunk independiente.
    return null
  }
  if (!image) return <div aria-hidden className={`bg-surface-strong ${className ?? ''}`} />
  return (
    <ResponsivePicture
      image={image.imageId}
      alt={image.alt}
      sizes="(min-width: 768px) 60vw, 100vw"
      className={className}
    />
  )
}
