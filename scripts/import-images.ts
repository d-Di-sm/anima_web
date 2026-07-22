/**
 * yarn images:import [ruta-externa]
 *
 * Copia las imágenes originales desde ANIMA_IMAGES_SOURCE (o la ruta pasada como
 * argumento) hacia `source-images/`, preservando subcarpetas (= categorías).
 * Nunca modifica ni elimina los originales. Operación aditiva e incremental.
 */
import fs from 'node:fs'
import path from 'node:path'
import { IMAGE_EXTENSIONS, SOURCE_DIR, formatBytes, loadEnv, walkImages } from './shared.ts'

loadEnv()

const cliSource = process.argv[2]
const source = cliSource ?? process.env.ANIMA_IMAGES_SOURCE

if (!source) {
  console.error(
    'ERROR: no hay ruta de origen. Define ANIMA_IMAGES_SOURCE en .env.local ' +
      '(ver .env.example) o pásala como argumento:\n  yarn images:import /ruta/a/imagenes',
  )
  process.exit(1)
}
if (!fs.existsSync(source) || !fs.statSync(source).isDirectory()) {
  console.error(`ERROR: la ruta de origen no existe o no es un directorio:\n  ${source}`)
  process.exit(1)
}

const files = walkImages(source)
const allEntries = fs.readdirSync(source, { recursive: true }) as string[]
const ignored = allEntries.filter((entry) => {
  const full = path.join(source, entry)
  if (!fs.existsSync(full) || fs.statSync(full).isDirectory()) return false
  const name = path.basename(entry)
  return name.startsWith('.') || !IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase())
})

let copied = 0
let skipped = 0
let bytes = 0
const errors: string[] = []

for (const rel of files) {
  const from = path.join(source, rel)
  const to = path.join(SOURCE_DIR, rel)
  try {
    const stat = fs.statSync(from)
    if (fs.existsSync(to)) {
      const existing = fs.statSync(to)
      if (existing.size === stat.size && existing.mtimeMs >= stat.mtimeMs) {
        skipped++
        continue
      }
    }
    fs.mkdirSync(path.dirname(to), { recursive: true })
    fs.copyFileSync(from, to)
    fs.utimesSync(to, stat.atime, stat.mtime)
    copied++
    bytes += stat.size
    console.log(`  + ${rel} (${formatBytes(stat.size)})`)
  } catch (error) {
    errors.push(`${rel}: ${(error as Error).message}`)
  }
}

console.log('\n── Importación ──────────────────────────')
console.log(`  Origen:     ${source}`)
console.log(`  Destino:    ${SOURCE_DIR}`)
console.log(`  Copiadas:   ${copied} (${formatBytes(bytes)})`)
console.log(`  Sin cambio: ${skipped}`)
if (ignored.length) console.log(`  Ignoradas (no-imagen): ${ignored.length}`)
if (errors.length) {
  console.error(`  Errores:    ${errors.length}`)
  for (const e of errors) console.error(`    ✗ ${e}`)
  process.exit(1)
}
console.log('\nSiguiente paso: yarn images:process')
