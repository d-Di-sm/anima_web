# Pipeline de imágenes

## Flujo

```
ANIMA_IMAGES_SOURCE (originales, fuera del repo — NUNCA se modifican)
        │  yarn images:import        (copia incremental, preserva subcarpetas)
        ▼
source-images/                       (entrada local · .gitignore)
        │  yarn images:process       (Sharp, incremental)
        ▼
public/media/generated/<categoría>/  (AVIF + WebP + JPEG × 480/768/1200/1600/2200 · .gitignore)
src/data/generated/image-manifest.json (manifiesto tipado · .gitignore)
        │
        ▼
src/lib/images.ts → <ResponsivePicture />
```

## Configuración

`.env.local` (no versionado; plantilla en `.env.example`):

```
ANIMA_IMAGES_SOURCE="/ruta/absoluta/a/las/imagenes/originales"
```

También acepta la ruta como argumento: `yarn images:import /otra/ruta`.

## Categorías

La subcarpeta de primer nivel dentro de la fuente define la categoría
(`hero/`, `architecture/`, `dining/`…). Archivos sueltos → categoría `general`.

> Estado actual: los 27 originales están planos, todo quedó en `general`.
> Recomendación: organizar la carpeta de originales en subcarpetas temáticas y
> re-ejecutar `import` + `process`; los ids cambiarían de `general/x` a
> `categoria/x` (actualizar los `imageId` en `src/content/local/data.ts`).

## Garantías del procesamiento

- **Recursivo** y **conserva la proporción**; nunca amplía imágenes pequeñas
  (una imagen de 1067px de ancho solo genera 480 y 768).
- **Orientación EXIF** corregida (`rotate()`); metadatos eliminados (Sharp no
  copia EXIF/GPS salvo petición explícita).
- **Nombres normalizados** (minúsculas, sin acentos/espacios) y **sin
  colisiones** (sufijo hash si dos fuentes normalizan igual).
- **Incremental:** huella `tamaño:mtime` por archivo en
  `src/data/generated/images-cache.json`; solo se reprocesa lo nuevo/modificado.
  La constante `PIPELINE_VERSION` del script invalida todo al cambiar calidades.
- **Errores claros:** una imagen corrupta se reporta con `✗` y el proceso
  termina con código ≠ 0; las demás sí se procesan.
- **Los originales jamás se tocan** (solo lectura).

## Manifiesto

`src/data/generated/image-manifest.json`, tipado por
`src/lib/image-manifest.ts`. Por imagen: id (`categoría/nombre`), dimensiones
reales, `aspectRatio`, color dominante, LQIP base64, y todas las variantes
(`src`, `width`, `height`, `format`).

`<ResponsivePicture image="general/foo" alt="…" sizes="(min-width:768px) 50vw, 100vw" />`
emite `<picture>` con AVIF → WebP → JPEG, `srcset/sizes`, dimensiones
intrínsecas (CLS 0) y lazy loading (usa `priority` solo above-the-fold).

## Calidades

AVIF q55 (principal) · WebP q75 · JPEG q78 mozjpeg progresivo (fallback de `<img>`).
Resultado actual: 1.28 GB de originales → 63.5 MB en 405 variantes.
