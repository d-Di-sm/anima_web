# ÁNIMA — Registro de Assets para Producción
Bloqueos **de producción, no de prototipo**: el sitio puede desarrollarse y revisarse con sustitutos marcados, pero **no debe publicarse** sin resolver los ítems P0.

> ⚠️ **Official vector logo required before production release.**

| # | Asset | Descripción | Formato requerido | Prioridad | Responsable | Impacto si falta | Sustitución provisional | Estado |
|---|---|---|---|---|---|---|---|---|
| 1 | Wordmark ÁNIMA VILLAGE | Logo principal con acento plano y proporciones regladas (BG p.5-6) | SVG (ideal) + AI/EPS; PNG transparente ≥2000px como mínimo aceptable | **P0** | Cliente / Conway+ | El sitio no puede salir a producción con logo aproximado (viola BG p.17) | `<BrandLogo />` placeholder tipográfico marcado `data-brand-placeholder` | ⏳ Solicitado |
| 2 | Símbolos de submarca | Liebre (Wellness), planta (Nature), brochazo (Art), figuras (Community) (BG p.8) | SVG + AI | P1 | Cliente / Conway+ | ⚠️ **Official sub-brand symbols required in SVG.** El sitio usa siluetas raster extraídas mecánicamente del PDF oficial (300 dpi, `public/brand/symbols/`, marcadas `data-symbol-placeholder`) — fieles pero no escalables a impresión/retina extrema | Máscaras raster oficiales tintables vía CSS mask | 🟨 Placeholder oficial en uso |
| 3 | Manual §03 Typography | **RESUELTO**: el manual completo (v. 39 págs., p.23-24) establece **Cardo** (Regular/Italic/Bold) — open source SIL OFL, self-hosted vía `@fontsource/cardo` | — | ~~P0~~ | — | — | — | ✅ Implementado (jul 23) |
| 4 | Manual §04 Graphic Resources / Image Tone | Reglas oficiales de tratamiento de imagen | PDF | P1 | Cliente / Conway+ | La dirección fotográfica se rige por inferencia (BRAND-AUDIT §15) | Criterios inferidos y documentados | ⏳ Solicitado |
| 5 | Manual §05 Applications | Ejemplos oficiales de aplicación | PDF | P2 | Cliente / Conway+ | Menor — referencia de composición | Composición inferida del deck | ⏳ Solicitado |
| 6 | Ilustración/mapa botánico del Village | Ilustración usada en póster y lightbox del aeropuerto (MT p.16, p.21) | SVG/AI o PNG ≥4000px | P1 | Cliente | El mapa usa foto aérea en vez del plano oficial ilustrado | Foto aérea nocturna + marcadores | ⏳ Solicitado |
| 7 | Paquete Branding/Photo/Storytelling/Illustration | Kit referido en MT p.21 para partners | Carpeta original | P1 | Cliente | Copy y fotografía se derivan de PDFs en vez del kit maestro | Extracción propia documentada | ⏳ Solicitado |
| 8 | Favicon / logomark mínimo | Versión mínima oficial del logo para pestaña/app | SVG/ICO | P1 | Cliente / Conway+ | Favicon actual es placeholder "Á" no oficial | `public/favicon.svg` provisional | ⏳ Solicitado |
| 9 | Lista vigente de marcas con fechas | Corte oficial abiertas/próximas (resuelve 8 `unverified`) | Documento con fecha de corte | **P0** (datos públicos) | Cliente | Directorio público incompleto/desactualizado | Subconjunto confirmado (29 open) | ⏳ Solicitado |
| 10 | Datos de contacto públicos | Email público, teléfono, km exacto, política de estacionamiento, horario de restaurantes | Confirmación escrita | P1 | Cliente | Secciones Visit/SEO sin contacto directo | Solo IG @animavillagecabo + ubicación general | ⏳ Solicitado |
| 11 | Dominio del nuevo sitio | ¿El sitio editorial vivirá en animavillage.com? | Confirmación | **P0** (SEO/canonical) | Cliente | Canonical y OG apuntando a dominio incorrecto | animavillage.com asumido, marcado en `src/lib/seo.tsx` | ⏳ Solicitado |

## Suspected source-document errors
Errores aparentes en los documentos fuente — **documentados sin corregir los originales**; no se usan en interfaz, copy ni metadata:

0. **"The classic, serif style of the Made Mirage font… positioning as a luxury, 5-star hotel… the modern, sans serif style of the Cardo font"** (Brand Guidelines v.39 p.24): párrafo contradictorio — nombra otra fuente ("Made Mirage"), llama "sans serif" a Cardo (una serif) y habla de un "hotel 5 estrellas". El titular de la página y todos los especímenes confirman a Cardo (serif) como primaria; el párrafo es boilerplate de otro proyecto. También p.34: mockups con "Torrance, CA" y "The luxury workspace born" — arte de plantilla, no copy de Ánima.
1. **"…symbolizes the spirit of South East Asia"** (Brand Guidelines p.5, texto descriptivo del wordmark). Incongruente con un proyecto de Los Cabos; con alta probabilidad es un remanente de plantilla del estudio. **No se utiliza en ningún lugar del sitio ni de la documentación aplicada.** Reportar a Conway+/cliente para corrección del manual.
2. **Warm Gray 2 C — RGB vs HEX inconsistentes** (Brand Guidelines p.19): RGB listado `209 194 180` = `#D1C2B4`; HEX listado `#D1C1A8`. El sitio adopta el HEX impreso (`#D1C1A8`) y registra la discrepancia. Confirmar valor canónico.
3. **Colombian Corner en ambas listas** (abierta y próximamente) del mismo deck (MT p.13).
4. **"97"** usado como "97 affiliated hotels" (MT p.4) y "97 General Managers" (MT p.6) — posible reutilización del dato.
5. **Km de la dirección** ilegible en el render del póster (MT p.16): lecturas 19.1 / 19.3 / 19.5.
