/**
 * Image Provider: única puerta de acceso al manifiesto generado por el pipeline.
 * Si el manifiesto aún no existe (clon fresco sin `yarn images:process`),
 * la app funciona con un manifiesto vacío y las imágenes degradan a un bloque neutro.
 */
import {
  EMPTY_MANIFEST,
  type ImageFormat,
  type ImageManifest,
  type ManifestImage,
} from './image-manifest'

// import.meta.glob no falla si el archivo no existe — clave para builds sin manifiesto.
const modules = import.meta.glob<{ default: ImageManifest }>('../data/generated/image-manifest.json', {
  eager: true,
})
const manifest: ImageManifest = Object.values(modules)[0]?.default ?? EMPTY_MANIFEST

export function getImage(id: string | null | undefined): ManifestImage | undefined {
  return id ? manifest.images[id] : undefined
}

export function getImagesByCategory(category: string): ManifestImage[] {
  return Object.values(manifest.images).filter((image) => image.category === category)
}

export function getAllImages(): ManifestImage[] {
  return Object.values(manifest.images)
}

export function srcSetFor(image: ManifestImage, format: ImageFormat): string {
  return image.variants
    .filter((variant) => variant.format === format)
    .map((variant) => `${variant.src} ${variant.width}w`)
    .join(', ')
}

/** JPEG de ~1200px (o el mayor disponible) como src de <img> para navegadores sin srcset. */
export function fallbackSrc(image: ManifestImage): string {
  const jpegs = image.variants.filter((variant) => variant.format === 'jpeg')
  return (jpegs.find((variant) => variant.width >= 1200) ?? jpegs[jpegs.length - 1])?.src ?? ''
}
