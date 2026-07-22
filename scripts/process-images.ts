/**
 * yarn images:process
 *
 * Optimiza `source-images/` → `public/media/generated/` y genera el manifiesto
 * tipado en `src/data/generated/image-manifest.json`.
 *
 * - Recursivo; la subcarpeta de primer nivel define la categoría (sin subcarpeta = "general").
 * - Nombres normalizados y sin colisiones.
 * - AVIF + WebP por tamaño, JPEG como fallback universal de <img>.
 * - Tamaños 480/768/1200/1600/2200 sin ampliar imágenes pequeñas.
 * - Corrige orientación EXIF y elimina metadatos.
 * - Incremental por huella (tamaño + mtime); solo reprocesa lo nuevo o modificado.
 * - Jamás toca los archivos originales.
 */
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import {
  CACHE_PATH,
  MANIFEST_PATH,
  OUTPUT_DIR,
  PUBLIC_BASE,
  SOURCE_DIR,
  TARGET_WIDTHS,
  formatBytes,
  normalizeName,
  walkImages,
} from './shared.ts'
import type { ImageManifest, ImageVariant, ManifestImage } from '../src/lib/image-manifest.ts'

/** Súbelo si cambias calidades/tamaños: invalida la caché y regenera todo. */
const PIPELINE_VERSION = 1

const QUALITY = { avif: 55, webp: 75, jpeg: 78 }

interface CacheEntry {
  fingerprint: string
  id: string
}
interface Cache {
  pipelineVersion: number
  entries: Record<string, CacheEntry>
}

const readJson = <T>(file: string): T | null => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as T
  } catch {
    return null
  }
}

if (!fs.existsSync(SOURCE_DIR)) {
  console.error(`ERROR: no existe ${SOURCE_DIR}.\nEjecuta primero: yarn images:import`)
  process.exit(1)
}

const files = walkImages(SOURCE_DIR)
if (files.length === 0) {
  console.warn('No hay imágenes en source-images/. Nada que procesar.')
  process.exit(0)
}

let cache = readJson<Cache>(CACHE_PATH)
if (!cache || cache.pipelineVersion !== PIPELINE_VERSION) {
  cache = { pipelineVersion: PIPELINE_VERSION, entries: {} }
}
const previousManifest = readJson<ImageManifest>(MANIFEST_PATH)

// ── Asignación de ids estable y sin colisiones ─────────────────────────────
const idByFile = new Map<string, string>()
const fileById = new Map<string, string>()
for (const rel of files) {
  const parsed = path.parse(rel)
  const category = rel.includes(path.sep) ? normalizeName(rel.split(path.sep)[0]) : 'general'
  let id = `${category}/${normalizeName(parsed.name)}`
  if (fileById.has(id)) {
    const hash = crypto.createHash('sha1').update(rel).digest('hex').slice(0, 8)
    id = `${id}-${hash}`
  }
  idByFile.set(rel, id)
  fileById.set(id, rel)
}

const manifest: ImageManifest = {
  version: 1,
  generatedAt: new Date().toISOString(),
  images: {},
}

let processed = 0
let skippedCount = 0
const errors: string[] = []

const fingerprintOf = (file: string): string => {
  const stat = fs.statSync(file)
  return `${stat.size}:${Math.round(stat.mtimeMs)}`
}

const outputsExist = (image: ManifestImage): boolean =>
  image.variants.every((v) => fs.existsSync(path.join(OUTPUT_DIR, ...v.src.replace(`${PUBLIC_BASE}/`, '').split('/'))))

for (const rel of files) {
  const abs = path.join(SOURCE_DIR, rel)
  const id = idByFile.get(rel)!
  const [category] = id.split('/')
  const fingerprint = fingerprintOf(abs)

  const cached = cache.entries[rel]
  const previous = previousManifest?.images[cached?.id ?? '']
  if (cached && cached.fingerprint === fingerprint && cached.id === id && previous && outputsExist(previous)) {
    manifest.images[id] = previous
    skippedCount++
    continue
  }

  try {
    const meta = await sharp(abs).metadata()
    if (!meta.width || !meta.height) throw new Error('sin dimensiones legibles (¿archivo corrupto?)')
    // Orientaciones EXIF 5-8 rotan 90°: el ancho/alto real queda intercambiado.
    const rotated = (meta.orientation ?? 1) >= 5
    const width = rotated ? meta.height : meta.width
    const height = rotated ? meta.width : meta.height

    const widths = TARGET_WIDTHS.filter((w) => w <= width)
    if (widths.length === 0) widths.push(width as (typeof TARGET_WIDTHS)[number])

    const outDir = path.join(OUTPUT_DIR, category)
    fs.mkdirSync(outDir, { recursive: true })

    const name = id.split('/')[1]
    const variants: ImageVariant[] = []

    for (const w of widths) {
      const base = sharp(abs, { limitInputPixels: 1e9 }).rotate().resize({ width: w, withoutEnlargement: true })
      const jobs: Array<[ImageVariant['format'], Promise<unknown>]> = [
        ['avif', base.clone().avif({ quality: QUALITY.avif, effort: 3 }).toFile(path.join(outDir, `${name}-${w}.avif`))],
        ['webp', base.clone().webp({ quality: QUALITY.webp }).toFile(path.join(outDir, `${name}-${w}.webp`))],
        [
          'jpeg',
          base
            .clone()
            .jpeg({ quality: QUALITY.jpeg, mozjpeg: true, progressive: true })
            .toFile(path.join(outDir, `${name}-${w}.jpg`)),
        ],
      ]
      await Promise.all(jobs.map(([, p]) => p))
      const heightAt = Math.round((w / width) * height)
      variants.push(
        { src: `${PUBLIC_BASE}/${category}/${name}-${w}.avif`, width: w, height: heightAt, format: 'avif' },
        { src: `${PUBLIC_BASE}/${category}/${name}-${w}.webp`, width: w, height: heightAt, format: 'webp' },
        { src: `${PUBLIC_BASE}/${category}/${name}-${w}.jpg`, width: w, height: heightAt, format: 'jpeg' },
      )
    }

    const tiny = await sharp(abs, { limitInputPixels: 1e9 })
      .rotate()
      .resize({ width: 24 })
      .webp({ quality: 40 })
      .toBuffer()
    const stats = await sharp(abs, { limitInputPixels: 1e9 }).resize({ width: 128 }).stats()
    const toHex = (n: number) => n.toString(16).padStart(2, '0')
    const dominant = `#${toHex(stats.dominant.r)}${toHex(stats.dominant.g)}${toHex(stats.dominant.b)}`

    manifest.images[id] = {
      id,
      name,
      category,
      sourceFile: rel,
      width,
      height,
      aspectRatio: Number((width / height).toFixed(4)),
      dominant,
      placeholder: `data:image/webp;base64,${tiny.toString('base64')}`,
      formats: ['avif', 'webp', 'jpeg'],
      widths: widths as number[],
      variants,
    }
    cache.entries[rel] = { fingerprint, id }
    processed++
    console.log(`  ✓ ${rel} → ${id} (${widths.join('/')}px)`)
  } catch (error) {
    errors.push(`${rel}: ${(error as Error).message}`)
    console.error(`  ✗ ${rel}: ${(error as Error).message}`)
  }
}

// Elimina de la caché entradas cuyo archivo fuente ya no existe.
for (const rel of Object.keys(cache.entries)) {
  if (!files.includes(rel)) delete cache.entries[rel]
}

fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true })
fs.writeFileSync(
  MANIFEST_PATH,
  JSON.stringify(
    { ...manifest, images: Object.fromEntries(Object.entries(manifest.images).sort(([a], [b]) => a.localeCompare(b))) },
    null,
    2,
  ),
)
fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2))

console.log('\n── Procesamiento ────────────────────────')
console.log(`  Procesadas:  ${processed}`)
console.log(`  Sin cambios: ${skippedCount}`)
console.log(`  Manifiesto:  ${path.relative(process.cwd(), MANIFEST_PATH)} (${Object.keys(manifest.images).length} imágenes)`)
console.log(`  Salida:      ${formatBytes(fs.existsSync(OUTPUT_DIR) ? dirSizeLocal(OUTPUT_DIR) : 0)} en public/media/generated/`)
if (errors.length) {
  console.error(`  ERRORES:     ${errors.length} — el pipeline falló para los archivos listados arriba.`)
  process.exit(1)
}

function dirSizeLocal(dir: string): number {
  let total = 0
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    total += entry.isDirectory() ? dirSizeLocal(full) : fs.statSync(full).size
  }
  return total
}
