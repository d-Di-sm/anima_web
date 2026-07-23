# Ánima Web — Instalación y uso

## Requisitos

- Node ≥ 20 (probado con 24)
- Yarn 4 (el repo incluye `.yarnrc.yml` con `nodeLinker: node-modules`)

## Primer arranque

```bash
yarn install
cp .env.example .env.local   # y ajusta ANIMA_IMAGES_SOURCE a tu carpeta de originales
yarn images:import           # copia originales → source-images/ (gitignored)
yarn images:process          # genera AVIF/WebP/JPEG + manifiesto
yarn dev                     # http://localhost:5410
```

Sin imágenes procesadas la app también arranca: el manifiesto vacío degrada las
imágenes a bloques neutros (útil en CI).

## Comandos

| Comando | Qué hace |
|---|---|
| `yarn dev` | Servidor de desarrollo (puerto 5410) |
| `yarn build` | Typecheck + build de producción en `dist/` |
| `yarn preview` | Sirve el build de producción |
| `yarn typecheck` | Solo TypeScript |
| `yarn lint` | ESLint |
| `yarn images:import` | Importa originales desde `ANIMA_IMAGES_SOURCE` (o `yarn images:import /ruta`) |
| `yarn images:process` | Optimiza imágenes (incremental) y regenera el manifiesto |
| `yarn images:clean` | Borra SOLO artefactos generados (pide confirmación o `--yes`) |
| `yarn images:report` | Pesos originales vs. optimizados y ahorro |

Ver [IMAGES.md](IMAGES.md) para el detalle del pipeline.

## Sistema de marca (Fase 1)

- Identidad regida por los documentos oficiales — auditoría y reglas en
  [BRAND-AUDIT.md](BRAND-AUDIT.md); tokens oficiales en `src/styles/tailwind.css`.
- El logo se renderiza SOLO vía `<BrandLogo />` (placeholder marcado).
  **Official vector logo required before production release** — faltantes en
  [PRODUCTION-ASSET-REGISTER.md](PRODUCTION-ASSET-REGISTER.md).
- Directorio de marcas con estados de verificación:
  [BRAND-DIRECTORY-VERIFICATION.md](BRAND-DIRECTORY-VERIFICATION.md); la UI
  nunca muestra registros `unverified` ni pop-ups fuera de vigencia.
- Todo dato temporal lleva `SourceMeta` y todo copy lleva procedencia
  (`official-copy` / `editorial-proposal`) en `src/content/`.

## Arquitectura (resumen operativo)

- `src/content/` — capa de contenido. La UI solo conoce la interfaz
  `ContentProvider` (`provider.ts`); hoy la implementa `local/` con datos
  tipados de muestra; en Fase 3 se añade `sanity/` con la misma interfaz.
- `src/lib/images.ts` — Image Provider: acceso al manifiesto generado. Toda
  imagen se renderiza vía `<ResponsivePicture />`; nunca se escribe un `src` a mano.
- `src/components/` — design system: `primitives/` (átomos) → `sections/`
  (organismos) → `layout/`. Los organismos reciben datos tipados, jamás hacen fetch.
- `src/features/map/` — `MapPreview` abstrae el mapa: hoy imagen, Fase 4 React
  Three Fiber (R3F y Three.js se instalarán hasta entonces, para no engordar el bundle).
- `src/app/` — providers (tema, smooth scroll, contenido) y rutas lazy (code
  splitting por página).
- Design tokens en `src/styles/tailwind.css` (colores de marca, tipografías,
  easing único, respiración de secciones). Dark mode preparado vía `data-theme`.

La visión completa está en [ARCHITECTURE.md](ARCHITECTURE.md). Las rutas del
pipeline de imágenes de este documento (§1/§9) fueron refinadas durante la
aprobación: la fuente local es `source-images/`, la salida es
`public/media/generated/` y el manifiesto vive en `src/data/generated/` —
este documento y IMAGES.md son la referencia vigente.
