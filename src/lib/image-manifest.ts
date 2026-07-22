/**
 * Contrato del manifiesto de imágenes.
 * Lo produce `scripts/process-images.ts` y lo consume `src/lib/images.ts`.
 */
export type ImageFormat = 'avif' | 'webp' | 'jpeg'

export interface ImageVariant {
  /** Ruta pública, p. ej. /media/generated/general/foto-1200.avif */
  src: string
  width: number
  height: number
  format: ImageFormat
}

export interface ManifestImage {
  /** Identificador estable: `${categoria}/${nombre-normalizado}` */
  id: string
  name: string
  category: string
  /** Ruta relativa del original dentro de source-images/ (trazabilidad). */
  sourceFile: string
  /** Dimensiones del original ya corregido por orientación EXIF. */
  width: number
  height: number
  aspectRatio: number
  /** Color dominante en hex — fondo mientras carga la imagen. */
  dominant: string
  /** LQIP: miniatura embebida en base64. */
  placeholder: string
  formats: ImageFormat[]
  widths: number[]
  variants: ImageVariant[]
}

export interface ImageManifest {
  version: 1
  generatedAt: string
  images: Record<string, ManifestImage>
}

export const EMPTY_MANIFEST: ImageManifest = {
  version: 1,
  generatedAt: '',
  images: {},
}
