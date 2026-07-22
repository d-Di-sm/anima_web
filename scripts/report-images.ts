/**
 * yarn images:report
 *
 * Compara el peso de las imágenes originales locales (source-images/) contra
 * los artefactos optimizados (public/media/generated/) y muestra el ahorro.
 */
import fs from 'node:fs'
import path from 'node:path'
import { MANIFEST_PATH, OUTPUT_DIR, SOURCE_DIR, formatBytes, walkImages } from './shared.ts'
import type { ImageManifest } from '../src/lib/image-manifest.ts'

if (!fs.existsSync(SOURCE_DIR)) {
  console.error('No existe source-images/. Ejecuta: yarn images:import')
  process.exit(1)
}

const sourceFiles = walkImages(SOURCE_DIR)
const sourceBytes = sourceFiles.reduce((sum, rel) => sum + fs.statSync(path.join(SOURCE_DIR, rel)).size, 0)

const manifest: ImageManifest | null = fs.existsSync(MANIFEST_PATH)
  ? JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
  : null

const byFormat: Record<string, { count: number; bytes: number }> = {}
const byCategory: Record<string, { count: number; bytes: number }> = {}
let generatedBytes = 0
let generatedCount = 0

const walk = (dir: string) => {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      walk(full)
      continue
    }
    const size = fs.statSync(full).size
    const format = path.extname(entry.name).slice(1)
    const category = path.relative(OUTPUT_DIR, path.dirname(full)) || '(raíz)'
    generatedBytes += size
    generatedCount++
    byFormat[format] = { count: (byFormat[format]?.count ?? 0) + 1, bytes: (byFormat[format]?.bytes ?? 0) + size }
    byCategory[category] = {
      count: (byCategory[category]?.count ?? 0) + 1,
      bytes: (byCategory[category]?.bytes ?? 0) + size,
    }
  }
}
walk(OUTPUT_DIR)

console.log('── Reporte de imágenes ─────────────────────────────')
console.log(`  Originales (source-images/): ${sourceFiles.length} archivos · ${formatBytes(sourceBytes)}`)
console.log(`  Generadas (public/media/generated/): ${generatedCount} archivos · ${formatBytes(generatedBytes)}`)
if (manifest) console.log(`  Manifiesto: ${Object.keys(manifest.images).length} imágenes registradas`)

if (generatedCount > 0) {
  console.log('\n  Por formato:')
  for (const [format, data] of Object.entries(byFormat).sort()) {
    console.log(`    ${format.padEnd(5)} ${String(data.count).padStart(4)} archivos · ${formatBytes(data.bytes)}`)
  }
  console.log('\n  Por categoría:')
  for (const [category, data] of Object.entries(byCategory).sort()) {
    console.log(`    ${category.padEnd(16)} ${String(data.count).padStart(4)} archivos · ${formatBytes(data.bytes)}`)
  }
  const delta = sourceBytes - generatedBytes
  const pct = sourceBytes > 0 ? ((delta / sourceBytes) * 100).toFixed(1) : '0'
  console.log(
    `\n  Ahorro total vs. originales: ${formatBytes(delta)} (${pct}% menos, con ${generatedCount} variantes responsive)`,
  )
} else {
  console.log('\n  Aún no hay artefactos generados. Ejecuta: yarn images:process')
}
