import type { ManifestImage } from '../../lib/image-manifest'
import { fallbackSrc, getImage, srcSetFor } from '../../lib/images'

export interface ResponsivePictureProps {
  /** Id del manifiesto (`categoria/nombre`) o la imagen ya resuelta. */
  image: ManifestImage | string
  alt: string
  /**
   * Atributo `sizes` real según el layout — crítico para no descargar de más.
   * Ej.: "(min-width: 1024px) 50vw, 100vw". Por defecto: pantalla completa.
   */
  sizes?: string
  /** true solo para imágenes above-the-fold (hero): eager + fetchpriority=high. */
  priority?: boolean
  className?: string
  imgClassName?: string
}

/**
 * Única forma de renderizar imágenes en la app: AVIF → WebP → JPEG con srcset,
 * dimensiones intrínsecas (CLS 0), lazy loading por defecto y color dominante
 * como fondo mientras carga.
 */
export function ResponsivePicture({
  image,
  alt,
  sizes = '100vw',
  priority = false,
  className,
  imgClassName,
}: ResponsivePictureProps) {
  const resolved = typeof image === 'string' ? getImage(image) : image

  if (!resolved) {
    if (import.meta.env.DEV) {
      console.warn(`[ResponsivePicture] Imagen no encontrada en el manifiesto: "${String(image)}". ¿Corriste \`yarn images:process\`?`)
    }
    // Bloque neutro que preserva el layout cuando falta el manifiesto.
    return <div aria-hidden className={`bg-surface-strong ${className ?? ''}`} />
  }

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSetFor(resolved, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSetFor(resolved, 'webp')} sizes={sizes} />
      <img
        src={fallbackSrc(resolved)}
        srcSet={srcSetFor(resolved, 'jpeg')}
        sizes={sizes}
        alt={alt}
        width={resolved.width}
        height={resolved.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ backgroundColor: resolved.dominant }}
        className={imgClassName ?? 'h-full w-full object-cover'}
      />
    </picture>
  )
}
