/**
 * yarn images:clean [--yes]
 *
 * Elimina ÚNICAMENTE los artefactos generados por el pipeline:
 *   - public/media/generated/
 *   - src/data/generated/image-manifest.json
 *   - src/data/generated/images-cache.json
 *
 * Nunca toca source-images/ ni la carpeta de originales.
 * Requiere confirmación interactiva o la bandera --yes.
 */
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline/promises'
import { CACHE_PATH, MANIFEST_PATH, OUTPUT_DIR, ROOT, dirSize, formatBytes } from './shared.ts'

const targets = [OUTPUT_DIR, MANIFEST_PATH, CACHE_PATH].filter((t) => fs.existsSync(t))

if (targets.length === 0) {
  console.log('No hay artefactos generados que eliminar.')
  process.exit(0)
}

console.log('Se eliminarán los siguientes artefactos generados:')
for (const t of targets) {
  const size = fs.statSync(t).isDirectory() ? dirSize(t) : fs.statSync(t).size
  console.log(`  - ${path.relative(ROOT, t)} (${formatBytes(size)})`)
}

const confirmed = process.argv.includes('--yes') || process.argv.includes('-y')
if (!confirmed) {
  if (!process.stdin.isTTY) {
    console.error('\nSesión no interactiva: usa la bandera --yes para confirmar.\n  yarn images:clean --yes')
    process.exit(1)
  }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  const answer = (await rl.question('\n¿Continuar? (escribe "si" para confirmar): ')).trim().toLowerCase()
  rl.close()
  if (answer !== 'si' && answer !== 'sí' && answer !== 'yes') {
    console.log('Cancelado. No se eliminó nada.')
    process.exit(0)
  }
}

for (const t of targets) {
  fs.rmSync(t, { recursive: true, force: true })
  console.log(`  ✓ eliminado ${path.relative(ROOT, t)}`)
}
console.log('\nListo. Regenera con: yarn images:process')
