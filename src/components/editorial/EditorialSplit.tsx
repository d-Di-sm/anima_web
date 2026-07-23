import type { PropsWithChildren } from 'react'
import type { ImageRef } from '../../content/types'
import { ResponsivePicture } from '../primitives/ResponsivePicture'

export type FieldTone = 'ivory' | 'sand' | 'clay' | 'olive' | 'sage' | 'ochre' | 'brown'

/**
 * Texto permitido por campo (matriz WCAG de la auditoría):
 * clay/ochre/sage/sand/ivory → SIEMPRE ink · brown/olive → SIEMPRE ivory.
 */
export const FIELD_STYLES: Record<FieldTone, string> = {
  ivory: 'bg-surface text-content',
  sand: 'bg-sand text-ink',
  clay: 'bg-clay text-ink',
  sage: 'bg-sage text-ink',
  ochre: 'bg-ochre text-ink',
  olive: 'bg-olive text-ivory',
  brown: 'bg-surface-inverse text-ivory',
}

interface EditorialSplitProps extends PropsWithChildren {
  image: ImageRef
  tone: FieldTone
  /** true: campo a la izquierda, foto a la derecha. */
  reverse?: boolean
  /** Proporción de la foto en desktop (fracción de 12 columnas). */
  mediaSpan?: 6 | 7 | 8
  sizes?: string
  priority?: boolean
  className?: string
  /** Clase del contenedor interno del campo (default: columna centrada). */
  fieldClassName?: string
  imgClassName?: string
}

/**
 * División fotografía / campo de color — el patrón compositivo central del
 * manual (pp. 9-16): imagen a un lado, campo cromático pleno al otro con
 * símbolo, frase y logo. Bloques planos: sin radios, sin sombras, sin overlay.
 * En móvil apila foto → campo.
 */
export function EditorialSplit({
  image,
  tone,
  reverse = false,
  mediaSpan = 7,
  sizes,
  priority = false,
  className,
  fieldClassName,
  imgClassName,
  children,
}: EditorialSplitProps) {
  // Clases literales (Tailwind no genera clases dinámicas).
  const SPANS: Record<6 | 7 | 8, [string, string]> = {
    6: ['md:col-span-6', 'md:col-span-6'],
    7: ['md:col-span-7', 'md:col-span-5'],
    8: ['md:col-span-8', 'md:col-span-4'],
  }
  const [mediaCols, fieldCols] = SPANS[mediaSpan]

  return (
    <div className={`grid md:grid-cols-12 ${className ?? ''}`}>
      <div className={`relative min-h-[46svh] md:min-h-0 ${mediaCols} ${reverse ? 'md:order-2' : ''}`}>
        <ResponsivePicture
          image={image.imageId}
          alt={image.alt}
          priority={priority}
          sizes={sizes ?? `(min-width: 768px) ${Math.round((mediaSpan / 12) * 100)}vw, 100vw`}
          className="absolute inset-0 block h-full w-full"
          imgClassName={imgClassName ?? 'h-full w-full object-cover'}
        />
      </div>
      <div className={`${FIELD_STYLES[tone]} ${fieldCols} ${reverse ? 'md:order-1' : ''}`}>
        <div className={fieldClassName ?? 'flex h-full flex-col items-center justify-center gap-8 px-8 py-16 text-center md:px-12'}>
          {children}
        </div>
      </div>
    </div>
  )
}
