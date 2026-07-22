import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

/** Entrada: copia local de trabajo de las imágenes originales (gitignored). */
export const SOURCE_DIR = path.join(ROOT, 'source-images')
/** Salida: imágenes optimizadas servidas por la app (gitignored). */
export const OUTPUT_DIR = path.join(ROOT, 'public', 'media', 'generated')
/** Manifiesto tipado consumido por <ResponsivePicture /> (gitignored). */
export const MANIFEST_PATH = path.join(ROOT, 'src', 'data', 'generated', 'image-manifest.json')
/** Caché incremental del pipeline (gitignored). */
export const CACHE_PATH = path.join(ROOT, 'src', 'data', 'generated', 'images-cache.json')
/** Ruta pública desde la que la app sirve las variantes. */
export const PUBLIC_BASE = '/media/generated'

export const TARGET_WIDTHS = [480, 768, 1200, 1600, 2200] as const

export const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.tif', '.tiff', '.webp', '.avif'])

/** Carga .env.local y .env (en ese orden, sin sobreescribir process.env). */
export function loadEnv(): void {
  for (const file of ['.env.local', '.env']) {
    const p = path.join(ROOT, file)
    if (!fs.existsSync(p)) continue
    for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
      const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
      if (!match) continue
      const key = match[1]
      let value = match[2]
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1)
      }
      if (!(key in process.env)) process.env[key] = value
    }
  }
}

/** Recorre un directorio de forma recursiva y devuelve rutas relativas de archivos de imagen. */
export function walkImages(dir: string): string[] {
  const results: string[] = []
  const walk = (current: string) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue
      const full = path.join(current, entry.name)
      if (entry.isDirectory()) {
        walk(full)
      } else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
        results.push(path.relative(dir, full))
      }
    }
  }
  if (fs.existsSync(dir)) walk(dir)
  return results.sort()
}

/** Normaliza un nombre de archivo a slug estable: minúsculas, sin acentos ni espacios. */
export function normalizeName(base: string): string {
  return base
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-')
}

export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${bytes} B`
}

export function dirSize(dir: string): number {
  let total = 0
  const walk = (current: string) => {
    if (!fs.existsSync(current)) return
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name)
      if (entry.isDirectory()) walk(full)
      else total += fs.statSync(full).size
    }
  }
  walk(dir)
  return total
}
