# ÁNIMA — Auditoría de Realineación Visual
**Fuente:** Brand Guidelines completo (39 págs., analizado visualmente al 100%) · **Fecha:** 22 jul 2026
Estados: ✅ `faithful` · 🟨 `partially-faithful` · ⬜ `visually-generic` · 🟥 `non-compliant` · 📦 `requires-asset`

## Hallazgos nuevos del manual completo (pp. 22–39)

1. **Tipografía (pp. 23–24):** "**Cardo is our primary typeface**" — Regular/Italic/Bold. Jerarquías impresas: Titles 40/40 · Subtitles 15/18 · Copy 9/12 (leading apretado en display, generoso en cuerpo pequeño). Especímenes con frases oficiales nuevas: *"From sunrise to sunset, a golden gleam shines on."* y *"The space between heaven and earth, night and day, man and nature, land and sea."*
2. **Image Tone (p. 26):** reglas explícitas — Sophisticated · Natural photography (**no posed models**) · Enjoying the moment · **No direct eye contact** · Spontaneous · Elements of nature · Tones that respect the palette · **Use of distant planes** · **Creating an idea of magnitude**.
3. **Aplicaciones (pp. 31–38) — el lenguaje compositivo:** símbolo de submarca como **sello grande y aislado** + wordmark pequeño abajo (totes p.31, bolsas p.37) · splits 50/50 foto/campo de color (pp. 9–16) · marfil + **líneas finas como estructura** (revistas p.34) · eyebrow pequeño + bloque Cardo + **símbolo diminuto como firma** (editorial p.35) · tarjetas planas de color pleno olive/sand (p.36) · sticker circular ochre con símbolo (p.38). Cero sombras, cero radios, cero gradientes.
4. **Errores de plantilla adicionales** (se suman al registro *Suspected source-document errors*): p.24 atribuye el estilo clásico a "**Made Mirage font**", llama a Cardo "sans serif" y menciona "positioning as a luxury, **5-star hotel**" — boilerplate de otro proyecto; el titular de la página y todos los especímenes confirman **Cardo** como primaria. p.34 muestra mockups con "**Torrance, CA**" y "The luxury workspace born" — arte de plantilla, no copy de Ánima.

## Auditoría de la interfaz actual

| Área | Estado | Actual → Manual (pág.) → Cambio propuesto | Impacto | Esfuerzo | Riesgo |
|---|---|---|---|---|---|
| Tipografía | 🟥 | Fraunces (interina) → **Cardo oficial** (p.23-24) → sustituir; jerarquía display 1.0–1.05 leading, subtítulos itálicos, cuerpo editorial Cardo, UI Inter | Muy alto | Bajo | Bajo (open source) |
| Uso de paleta | 🟥→⬜ | Paleta como acento sobre marfil → el manual la usa como **estructura** (divisores olive pp.15/22/25/30, splits de color pp.9-16, tarjetas planas p.36) → campos cromáticos que construyen secciones | Muy alto | Medio | Contraste (mitigado con matriz WCAG) |
| Símbolos | 🟥📦 | Ausentes → protagonistas del sistema (pp.8, 21, 31-38) → `SubBrandMark` con siluetas oficiales extraídas mecánicamente del PDF (máscaras raster tintables), pendientes de SVG | Muy alto | Medio | Bajo (placeholder marcado) |
| Composición | ⬜ | Full-bleed + overlay + texto encima (patrón editorial genérico) → **split foto/campo de color** con símbolo centrado y logo pequeño (pp.9-16) → `EditorialSplit`/`WorldPanel` | Muy alto | Medio-alto | Medio |
| Escala | 🟨 | Display 11vw protagonista → el manual usa titulares **discretos** y deja el peso al color/símbolo/foto → reducir display, subir presencia de campo cromático | Alto | Bajo | Bajo |
| Fotografía | 🟨 | 27 fotos oficiales ✅ pero algunas con personas prominentes de frente → re-curar con reglas p.26 (sin posados, planos lejanos, magnitud) — ver matriz abajo | Medio | Bajo | Bajo |
| Espacio negativo | ✅ | Generoso ✓ (coincide con manual) | — | — | — |
| Fondos | 🟨 | Casi todo marfil → alternancia controlada marfil/sand/campos de color | Alto | Bajo | — |
| Bordes/radios/sombras | ✅ | Ya no hay radios ni sombras ✓; hairlines presentes ✓ | — | — | — |
| Jerarquía editorial | 🟨 | Eyebrow+display correcto pero uniforme → añadir patrón "eyebrow + Cardo + símbolo-firma" (p.35) | Medio | Bajo | — |
| Navbar | ✅/🟨 | Inter para nav ✓, sobria ✓ → solo hereda Cardo en el logo placeholder | Bajo | Trivial | — |
| Hero | ⬜ | Foto fullscreen + display gigante + gradiente (landing genérica premium) → **split**: foto 65% + campo sand 35% con frase Cardo y logo pequeño (patrón pp.9-16) | Muy alto | Medio | Medio |
| Discover | 🟨 | Sticky full-bleed con overlay → **WorldPanel split** por mundo: símbolo+color+frase oficial (Wellness/Nature/Art); Retail/Dining sin símbolo, resueltos con color/tipografía | Muy alto | Alto | Medio |
| Retail | 🟨 | Directorio tipográfico ✓ (afín a p.34) → aplicar Cardo + rules; paleta brown/sand/clay | Medio | Bajo | — |
| Dining | ⬜ | Igual a otros mundos → ochre/olive/brown + composición propia sin símbolo | Medio | Bajo | — |
| Art & Culture | 🟨 | Foto + texto → ochre/sage + brochazo + itálicas (pp.13-14) | Alto | Medio | — |
| Wellness | 🟨 | Foto + texto → clay/brown/ivory + liebre + frase oficial (pp.9-10) | Alto | Medio | — |
| Nature | 🟨 | Foto + texto → olive/sage/sand + planta + macro vegetal (pp.11-12) | Alto | Medio | — |
| Programming | 🟨 | Scroller correcto → encabezado como aplicación Community (símbolo + olive + crossroad) | Alto | Medio | — |
| Journal | 🟨 | Grilla 1+2 uniforme → bloques rectangulares asimétricos, proporciones variadas, rules, Cardo, símbolo ocasional (pp.34-36) | Alto | Medio | — |
| Visit | 🟨 | Correcta pero administrativa en la fila de datos → sand field + rules editoriales | Medio | Bajo | — |
| Mapa | 🟨📦 | Marcadores punto genérico → marcadores con símbolo de submarca donde aplique, formas simples olive/brown/sage/ochre; espacio reservado para ilustración botánica | Medio | Medio | 📦 ilustración |
| Footer | 🟨 | Brown ✓ + BrandLogo ✓ pero 3 columnas densas + newsletter dominante → aplicación física: fila de 4 símbolos (patrón totes p.31), nav simple, frase Cardo de cierre, newsletter en una línea | Alto | Medio | — |

## Propuesta de dirección visual (resumen)

**"El manual, desplegado en scroll."** Cada sección del sitio se comporta como una página de aplicación del manual: splits foto/color, símbolo como sello, marfil como papel, líneas finas como retícula visible, Cardo hablando y Inter señalizando. La paleta deja de decorar y pasa a **construir**: los mundos se reconocen por su campo cromático antes que por su titular.

## Mapa de color por sección (orientativo, no rígido)

| Sección | Base | Campo/acentos |
|---|---|---|
| Navbar | transparente/marfil | ink |
| Hero | fotografía | **sand** (campo del split) + brown |
| Intro/About | **ivory** | rules brown |
| Discover·Retail | foto + **brown** | sand |
| Discover·Dining | foto + **ochre** | brown |
| Discover·Art | foto + **sage** | brochazo brown |
| Discover·Wellness | foto + **clay** | liebre brown |
| Discover·Nature | foto + **olive** | planta ivory |
| Community & Programming | **olive** cabecera + ivory strip | figuras ivory, ochre acentos |
| Journal | **ivory** | rules, foto variada, brochazo firma |
| Visit | ivory + **sand** (bloque práctico) | brown |
| Mapa | foto aérea | marcadores olive/brown/sage/ochre |
| Footer | **brown** | símbolos ivory, rules ivory/15 |

Distribución aproximada: 55% ivory/sand · 20% fotografía · 25% campos cromáticos.

## Estrategia de símbolos

- **Fuente:** siluetas extraídas mecánicamente del PDF oficial (p.8, 300 dpi → máscaras alfa en `public/brand/symbols/*.png`). **Sin trazado manual, sin formas inventadas, sin librerías de iconos.** Tintables vía CSS `mask` + `currentColor` en cualquier color de paleta (como demuestra p.21).
- **Usos:** sello grande en WorldPanel (Wellness/Nature/Art) y cabecera Community · firma diminuta en Journal/editorial (patrón p.35) · marcadores del mapa (rollout) · fila de motivos en footer (patrón totes p.31) · nunca junto a títulos como icono pequeño genérico.
- **Reglas:** decorativos → `aria-hidden`; funcionales → texto accesible; nunca animados como stickers (solo aparición/opacity — son sellos); nunca en Retail/Dining.
- 📦 **Official sub-brand symbols required in SVG** (registrado en PRODUCTION-ASSET-REGISTER).

## Auditoría Cardo

- **Identidad:** serif humanista old-style (base Bembo) — coincide con los especímenes del manual (p.23: A, a, C, números, la itálica caligráfica).
- **Disponibilidad:** open source **SIL OFL**, Google Fonts; self-hosted vía `@fontsource/cardo` (instalada). Pesos disponibles = exactamente los del manual: **Regular, Italic, Bold** (sin light — el display usa Regular, como el manual).
- **Traducción responsive de las jerarquías impresas:** Titles 40/40 → display web leading **1.0–1.05**, tracking ~0; Subtitles 15/18 → subtítulo editorial 1.2 (con itálica para énfasis); Copy 9/12 → cuerpo editorial 1.33 en tamaños pequeños. Números editoriales en Cardo (old-style feel); UI/metadata permanecen en Inter Medium con tracking positivo.
- **Riesgos:** Cardo carece de optical sizes y light weights — en cuerpos muy grandes se compensa con leading 1.0 y color ink; itálica solo en 400 (suficiente: el manual solo la usa así). El wordmark NO se recrea con Cardo (sigue el placeholder controlado).

## Componentes a crear/ajustar

Nuevos: `SubBrandMark` · `EditorialSplit` (split genérico foto/campo, absorbe ImageColorDiptych) · `WorldPanel` (usa EditorialSplit) · `BrandRule` (línea fina con etiqueta opcional) · `BrandedSectionHeader` (eyebrow + Cardo + símbolo-firma opcional).
Ajustados: `Text` (jerarquía Cardo), `HeroCinematic` (split), `DiscoverBlocks` (WorldPanels), `ProgrammingStrip` (cabecera Community), `JournalFeed` (revista asimétrica), `Footer` (aplicación física), `BrandLogo` (Cardo en placeholder), tokens.
Diferidos a rollout: `EditorialQuote`, `EditorialIndex`, `MapLegend`, `BrandColorField` como wrapper independiente (por ahora vive dentro de EditorialSplit — evita duplicar).

## Wireframes (baja fidelidad)

```
HERO (split B)                      DISCOVER · WorldPanel (ej. Wellness)
┌──────────────┬────────┐           ┌────────┬──────────────┐
│              │ [logo] │           │  CLAY  │              │
│   FOTO 65%   │        │           │  🐇    │   FOTO 50%   │
│  atardecer   │ Cardo  │           │ frase  │  yoga        │
│              │ frase  │           │ oficial│              │
│              │  CTA   │           │ [CTA]  │              │
│              │ ─scroll│           │ ÁNIMA↓ │              │
└──────────────┴────────┘           └────────┴──────────────┘
   (sand field, brown text)          (alterna lado por mundo; Retail/Dining sin símbolo)

SUBMARCA · Community header         JOURNAL (revista pp.34-36)          FOOTER (aplicación)
┌──────────────────────┐            ─────────────────────────           ┌──────────────────────┐
│ OLIVE     👥 (sello) │            REVISTA ✎(firma art)                │ BROWN                │
│ "A crossroad of      │            ┌────────┐  ┌──┐ texto              │  🐇  🌿  ✎  👥      │
│  local, global,      │            │foto 4:3│  │4:5│ Cardo             │ ───────────────────  │
│  neighbors &friends" │            └────────┘  └──┘                    │ nav · visita · news  │
│ People attract people│            ── rule ──────────                  │ "From sunrise to     │
└──────────────────────┘            texto ┌────────────┐                │  sunset…" (Cardo it) │
   + scroller ivory                       │ foto 16:10 │                │ [logo pequeño] ES/EN │
                                          └────────────┘                └──────────────────────┘
```

## Riesgos de contraste (calculados)

- Texto normal solo: ink sobre ivory/sand/sage · ivory sobre brown/olive. **AA verificado.**
- Solo display (≥24px): ink sobre clay (4.26) y ochre (4.01).
- **Prohibido texto:** ivory sobre clay (2.1) / sand (1.8) / sage (2.0) / ochre (2.2) · olive sobre sage · brown sobre olive (2.1) — en campos clay/ochre/sage el texto va SIEMPRE en ink; en brown/olive SIEMPRE en ivory. Símbolos decorativos pueden usar cualquier combinación (no informan).
- Focus ring olive sobre ivory 5.0 ✓; sobre campos olive → alternar a ink (se maneja por contexto).

## Assets oficiales faltantes (delta)

Sin cambios en la lista P0 (wordmark SVG, lista de marcas, dominio) **excepto**: ✅ tipografía oficial RESUELTA (Cardo, open source — ya no bloquea) · símbolos ahora con placeholder oficial raster de alta fidelidad, SVG sigue pendiente (P1) · ilustración botánica sigue pendiente (P1). Se actualizará el registro.

## Plan exacto del PASO A (visual direction prototype)

1. **Tokens:** Cardo (400/700/italic) sustituye a Fraunces; jerarquía `Text` recalibrada (display/title Cardo leading 1.0–1.08; nuevo variant `subtitle` itálico; body editorial Cardo; UI intacta en Inter).
2. **`SubBrandMark`** con las 4 siluetas oficiales extraídas (mask/currentColor, API completa, a11y).
3. **`EditorialSplit` + `BrandRule` + `BrandedSectionHeader`.**
4. **Navbar:** sin cambios estructurales (ya fiel); hereda Cardo vía BrandLogo.
5. **Hero split** (dirección B): foto virroylola-0001 65% + campo sand 35% (logo arriba, frase Cardo, CTA, indicador); móvil apila foto→campo.
6. **Discover completo como WorldPanels** (es una sección): 5 splits sticky con campo cromático por mundo, símbolo en Wellness/Nature/Art, frases oficiales; Retail/Dining tipográficos.
7. **Sección de submarca:** cabecera de Community & Programming como aplicación olive con figuras + "A crossroad of local, global, neighbors & friends" (People attract people pasa a línea secundaria).
8. **Journal** rediseñado como revista (proporciones variadas, rules, Cardo, firma de brochazo).
9. **Footer** como aplicación física (fila de símbolos, nav simple, frase Cardo de cierre, newsletter mínima).
10. Validación (build/lint/typecheck, capturas desktop/móvil, contraste) — **sin commit, sin rollout** (las páginas internas conservan el estilo anterior hasta aprobación).
