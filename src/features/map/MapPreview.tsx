import type { ImageRef, MapPoint } from '../../content/types'
import { track } from '../../lib/analytics'
import { ResponsivePicture } from '../../components/primitives/ResponsivePicture'

type MapRenderer = 'image' | 'scene'

/**
 * Abstracción del mapa. El renderer actual es una imagen; en Fase 4 `scene`
 * montará el modelo 3D (React Three Fiber, lazy) sin cambiar esta API.
 * La capa de marcadores es independiente del renderer: los mismos MapPoint
 * alimentarán el mapa 3D.
 */
const ACTIVE_RENDERER = (import.meta.env.VITE_MAP_RENDERER ?? 'image') as MapRenderer

interface MapPreviewProps {
  image?: ImageRef
  points?: MapPoint[]
  activeId?: string | null
  onSelect?: (id: string | null) => void
  className?: string
}

export function MapPreview({ image, points = [], activeId = null, onSelect, className }: MapPreviewProps) {
  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      {ACTIVE_RENDERER === 'image' ? (
        image ? (
          <ResponsivePicture
            image={image.imageId}
            alt={image.alt}
            sizes="(min-width: 768px) 60vw, 100vw"
            className="block h-full w-full"
          />
        ) : (
          <div aria-hidden className="h-full w-full bg-surface-strong" />
        )
      ) : // Fase 4: <MapScene points={points} …/> — R3F en chunk independiente.
      null}

      {/* Capa de marcadores (agnóstica del renderer). */}
      {points.map((point) => {
        const active = point.id === activeId
        return (
          <button
            key={point.id}
            type="button"
            onClick={() => {
              onSelect?.(active ? null : point.id)
              track('map_interaction', { point: point.id, action: active ? 'deselect' : 'select' })
            }}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
            aria-label={`${point.label} en el mapa`}
            aria-pressed={active}
          >
            <span
              aria-hidden
              className={`block h-3 w-3 rounded-full border transition-all duration-300 ease-(--ease-brand) ${
                active
                  ? 'scale-150 border-ivory bg-ivory'
                  : 'border-ivory/80 bg-ivory/30 group-hover:scale-125 group-hover:bg-ivory/70'
              }`}
            />
            <span
              className={`pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap bg-ink/80 px-2.5 py-1 font-sans text-[0.625rem] uppercase tracking-[0.18em] text-ivory backdrop-blur-sm transition-opacity duration-300 ${
                active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
              }`}
            >
              {point.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
