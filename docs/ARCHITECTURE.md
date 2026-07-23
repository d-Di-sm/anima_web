# ÁNIMA VILLAGE — Dirección Creativa & Arquitectura Digital
**Versión 1.1 — Julio 2026 — Aprobada**

> **Nota de vigencia (22 jul 2026):** tras recibir los documentos oficiales de marca,
> quedaron SUPERSEDIDOS los apartados de este documento sobre: paleta (§6 — ahora
> los 6 Pantones oficiales, ver BRAND-AUDIT.md §11), tipografía (§6 — Fraunces es
> *temporary editorial display typeface — pending official brand typography*),
> navegación (§2 — ver PHASE-1-REPORT.md: Architecture salió del navbar; entraron
> Nature y Programming), dark mode (retirado como feature visible) y el copy de
> ejemplo. La arquitectura técnica (providers, pipeline, motion, rutas) sigue vigente.

---

## 0. Concepto Creativo

**Ánima no es un lugar que visitas. Es un lugar que te atraviesa.**

La palabra *ánima* — alma, aliento, lo que da vida — es el concepto rector de toda la
experiencia digital. El sitio no describe un distrito comercial: **respira como uno**.

Tres principios editoriales gobiernan cada decisión:

1. **El sitio es un paseo, no un menú.** El scroll es caminar. Cada sección es doblar
   una esquina y descubrir algo. Nunca se muestra todo a la vez.
2. **La emoción precede a la información.** Primero la luz de Los Cabos, la textura de
   la piedra, una mesa al atardecer. Después —y solo después— horarios, mapas, marcas.
3. **Silencio como lujo.** Espacio en blanco extremo, tipografía enorme con pocas
   palabras, una sola imagen por pensamiento. Si una sección puede decir menos, dice menos.

**Tono de voz:** primera persona del lugar, frases cortas, sensoriales, bilingüe-ready
(ES/EN). Nunca "visítanos", nunca "promoción". Ejemplo de titular de hero:
> *"Donde el desierto aprende a respirar."*

---

## 1. Arquitectura del Proyecto

```
anima-web/
├── docs/                        # Este documento, guías de contenido y pipeline
├── scripts/
│   └── images.mjs               # Pipeline Sharp: Images/ → public/images/ + manifest
├── public/
│   └── images/                  # Generado. Nunca se edita a mano.
│       ├── manifest.json        # Índice de todas las variantes generadas
│       ├── hero/ architecture/ retail/ dining/ art/ wellness/ events/ journal/ visit/
├── src/
│   ├── app/                     # Shell: router, providers, layout raíz
│   │   ├── App.tsx
│   │   ├── routes.tsx           # Rutas lazy (code splitting por página)
│   │   └── providers/           # SmoothScroll (Lenis), Theme, Content
│   ├── components/              # Design System (ver §5)
│   │   ├── primitives/          # Átomos: Text, Picture, Button, Divider, Icon
│   │   ├── editorial/           # Moléculas: EditorialHero, QuoteSection, LargeImageText…
│   │   ├── sections/            # Organismos: DiscoverBlocks, EventsCarousel, JournalFeed…
│   │   └── layout/              # Navbar, Footer, PageShell
│   ├── content/                 # CAPA DE CONTENIDO (clave de la arquitectura)
│   │   ├── types.ts             # Tipos de dominio: Experience, Venue, Event, Article…
│   │   ├── provider.ts          # Interfaz ContentProvider (agnóstica de fuente)
│   │   ├── local/               # Implementación actual: JSON tipado local
│   │   └── sanity/              # Implementación futura: cliente + GROQ (misma interfaz)
│   ├── features/
│   │   └── map/                 # MapProvider: hoy <MapImage>, mañana <MapScene> (R3F)
│   ├── hooks/                   # useReveal, useParallax, useScrollProgress, useMedia
│   ├── lib/                     # gsap.ts (registro plugins), seo.ts, utils
│   ├── motion/                  # Sistema de animación: tokens, variants, choreography
│   ├── pages/                   # Home, Retail, Dining, Architecture, Art, Wellness,
│   │                            # Events, Journal, JournalArticle, Visit, [slug] detail
│   └── styles/                  # tailwind.css, tokens (CSS custom properties)
├── sanity/                      # Studio (workspace separado, mismo repo)
│   └── schemas/
└── vite.config.ts
```

**Decisiones estructurales clave:**

- **Capa de contenido con patrón Provider.** Ningún componente importa Sanity ni JSON
  directamente. Todos consumen `ContentProvider` (interfaz TypeScript). Hoy la implementa
  `local/` (JSON tipado); al conectar Sanity solo se cambia la implementación. Cero
  refactor de UI. Lo mismo aplica al mapa.
- **Imágenes por manifiesto.** El pipeline genera `manifest.json` con cada imagen, sus
  variantes (AVIF/WebP/JPEG × 5 anchos), dimensiones y dominante de color (placeholder
  LQIP). El componente `<Picture>` consume el manifiesto: nunca se escribe un `src` a mano.
- **Code splitting por ruta** con `React.lazy` + prefetch on-hover en la navbar.
- **Monorepo ligero:** web y Sanity Studio conviven en el repo, deploy independiente.

---

## 2. Sitemap

```
/                       Home — la experiencia editorial completa
/discover               Explora Ánima — índice narrativo de los mundos
/retail                 Distrito Comercial
/retail/:slug           Detalle de tienda/espacio
/dining                 Gastronomía
/dining/:slug           Detalle de restaurante
/architecture           Arquitectura — la historia del diseño del lugar
/art                    Arte — programa, instalaciones, artistas
/art/:slug              Detalle de obra/instalación
/wellness               Wellness
/events                 Eventos — calendario editorial
/events/:slug           Detalle de evento
/journal                Revista
/journal/:slug          Artículo
/visit                  Planifica tu visita — mapa, horarios, cómo llegar, FAQ
```

**Navbar (8 ítems):** Discover · Retail · Dining · Architecture · Art · Wellness ·
Events · Visit — y **Journal vive en el footer + home** para respetar el límite de 8.
Transparente sobre el hero, se materializa (fondo blur + hairline) al hacer scroll,
se oculta al bajar y reaparece al subir.

---

## 3. User Journey

**Persona primaria:** viajero internacional de lujo planeando Los Cabos (70% mobile).
**Persona secundaria:** residente/local buscando qué hacer este fin de semana.
**Persona terciaria:** prensa, inversionistas, marcas potenciales.

```
DESCUBRIMIENTO          INMERSIÓN              DESEO                 ACCIÓN
Instagram / prensa  →   Hero cinematográfico → Featured Experiences → Plan Your Visit
búsqueda "Los Cabos     Scroll = paseo:        "Sunset Dinner",       mapa, horarios,
things to do"           historia, mundos,      "Art Walk"…            cómo llegar,
                        arquitectura, arte     Journal profundiza     guardar evento
```

- **El primer viaje nunca termina en una lista.** Termina en una emoción con un solo
  CTA claro: *Plan your visit*.
- **El viaje de retorno** (usuario que ya conoce) entra directo por Events o Dining:
  esas páginas cargan rápido y van al grano tras su hero.
- **Métricas de éxito:** scroll depth en home >70%, tiempo en sitio >2:30,
  clics a "Plan your visit" y "Get directions".

---

## 4. Wireframes (Home)

Baja fidelidad, proporciones reales de ritmo. `▓` = imagen, `·` = espacio en blanco.

```
┌─────────────────────────────┐
│ ▓▓▓▓▓▓▓▓ HERO 100vh ▓▓▓▓▓▓ │  Video/imagen fullscreen. Logo-título enorme
│ ▓   Á N I M A            ▓ │  (clamp 8-14vw). Una frase. CTA "Discover".
│ ▓   Donde el desierto…   ▓ │  Scroll indicator sutil.
├─────────────────────────────┤
│ · · · · · · · · · · · · · · │  RESPIRO 20vh
│   Texto editorial   │ ▓▓▓▓  │  INTRO: 2 columnas asimétricas (5/7).
│   3-4 líneas máx.   │ ▓▓▓▓  │  Imagen con parallax lento. Text reveal por líneas.
│ · · · · · · · · · · · · · · │
├─────────────────────────────┤
│ ▓▓▓▓▓▓ RETAIL ~90vh ▓▓▓▓▓▓ │  DISCOVER: 5 bloques full-bleed apilados.
│ ▓▓▓▓▓▓ DINING ~90vh ▓▓▓▓▓▓ │  Título enorme sobre imagen. Hover: la imagen
│ ▓▓▓▓ ARCHITECTURE… ▓▓▓▓▓▓▓ │  escala 1.03 y el título se desliza. Sticky-stack
│ … ART · WELLNESS           │  sutil (cada bloque cubre al anterior).
├─────────────────────────────┤
│ ←  EXPERIENCES  → (drag)   │  FEATURED EXPERIENCES: scroller horizontal.
│  ▓▓▓▓▓  ▓▓▓▓▓  ▓▓▓▓▓      │  Piezas 70vh, tipografía sobre imagen, sin bordes
│  Sunset  Art     Wellness  │  de tarjeta. Progreso con hairline, drag + rueda.
├─────────────────────────────┤
│ · EVENTS ─ carrusel 1-up · │  EVENTOS: una pieza dominante a la vez, fecha
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓  12 AGO    │  tipográfica gigante como elemento gráfico.
├─────────────────────────────┤
│ JOURNAL                    │  3 artículos: 1 grande + 2 menores, asimétrico.
│ ▓▓▓▓▓▓▓▓▓▓  ▓▓▓▓  ▓▓▓▓    │
├─────────────────────────────┤
│ PLAN YOUR VISIT            │  Mapa (placeholder→R3F), horarios, cómo llegar,
│ ▓▓ mapa ▓▓ │ info · FAQ   │  FAQ en acordeón hairline.
├─────────────────────────────┤
│ FOOTER: Á N I M A enorme,  │  Wordmark gigante, columnas mínimas, newsletter
│ nav, legal, newsletter     │  de una línea.
└─────────────────────────────┘
```

**Páginas de categoría** — mismo sistema, siempre: `EditorialHero` (80vh) →
intro de 2 columnas → **listado editorial** (bloques grandes alternando layout
izquierda/derecha, NUNCA grid de tarjetas) → detalle → relacionados (3 máx).

---

## 5. Sistema de Componentes

**Primitives (átomos)**

| Componente | Rol |
|---|---|
| `Picture` | Única puerta de imágenes: manifiesto, srcset/sizes, AVIF→WebP→JPEG, LQIP, lazy salvo `priority` |
| `Text` | Escala tipográfica completa vía variant (`display`, `title`, `lead`, `body`, `caption`, `eyebrow`) |
| `Button` / `LinkCTA` | Texto + hairline animada; nunca botones "pill" |
| `AnimatedDivider` | Hairline que se dibuja al entrar en viewport |
| `Reveal` | Wrapper de entrada (fade/clip/lines) — toda animación de entrada pasa por aquí |

**Editorial (moléculas)** — `EditorialHero`, `SectionTitle`, `FullBleedImage`,
`LargeImageText`, `QuoteSection`, `ExperienceCard`, `LocationCard`, `JournalCard`,
`EventSlide`, `StatLine`.

**Sections (organismos)** — `HeroCinematic`, `EditorialIntro`, `DiscoverBlocks`,
`HorizontalScroller`, `ImmersiveGallery`, `EventsCarousel`, `JournalFeed`,
`MapPreview`, `VisitInfo`, `RelatedItems`.

**Layout** — `Navbar`, `Footer`, `PageShell` (SEO + transición de página).

Regla: los organismos reciben **datos de dominio tipados** (`Experience[]`, `Event[]`…),
jamás hacen fetch. Las páginas orquestan datos → secciones.

---

## 6. Sistema de Diseño

**Tipografía**
- **Display serif:** *Fraunces* (variable, open source) — carácter editorial, ópticas
  grandes. Si hay presupuesto de licencias recomiendo *Canela* o *GT Sectra* (fase 2;
  el sistema tipográfico es intercambiable por tokens).
- **Sans de soporte:** *Inter* (UI, captions, eyebrows en tracking amplio).
- Escala fluida con `clamp()`: display 8–14vw en heros, títulos de sección 4–6vw,
  cuerpo 17–19px, line-height generoso (1.6 cuerpo, 1.05 display).

**Color** — paleta Baja: desierto + mar + piedra.

| Token | Light | Uso |
|---|---|---|
| `--bone` | `#F5F1EA` | Fondo base (nunca blanco puro) |
| `--ink` | `#1A1815` | Texto (nunca negro puro) |
| `--sand` | `#CBB99A` | Acentos cálidos, fondos alternos |
| `--stone` | `#8A8378` | Texto secundario |
| `--sea` | `#27414A` | Acento profundo, dark surfaces |
| `--dusk` | `#B0623C` | Acento terracota, usado con extrema moderación |

Dark mode preparado vía CSS custom properties (`data-theme`), invirtiendo bone↔ink
hacia un "modo atardecer" cálido, no un dark gris genérico.

**Espaciado y ritmo** — secciones separadas por 20–30vh de aire; contenedor máx.
1600px con full-bleed frecuente; grid de 12 columnas usado asimétricamente (5/7, 4/8).
**Imagen:** sin bordes redondeados, sin sombras. La fotografía siempre a sangre o
alineada al grid, nunca "en tarjeta".

---

## 7. Estructura del CMS (Sanity)

**Documentos:**

```
experience    { title, slug, tagline, story(portableText), heroImage, gallery[],
                category→, duration, schedule, featured, seo }
venue         { name, slug, type: retail|dining|wellness, tagline, description,
                heroImage, gallery[], hours[], location→mapPoint, links, featured, seo }
event         { title, slug, dateStart, dateEnd, tagline, story, heroImage,
                venue→, ticketUrl, featured, seo }
article       { title, slug, excerpt, body(portableText+imágenes full-bleed),
                heroImage, author→, category, publishedAt, related[]→, seo }
artwork       { title, slug, artist→, story, images[], location→mapPoint, year }
author        { name, role, portrait }
mapPoint      { id, label, coordinates{x,y,z}, category }   ← listo para R3F
visitInfo     { hours[], parking, directions(portableText), faq[{q,a}], contact }
siteSettings  { heroVideo/Image, heroTitle, heroTagline, announcements[], social }
page          { pageId, hero{...}, intro{...}, seo }        ← copy editorial por página
```

**Notas:** `venue.type` unifica retail/dining/wellness en un solo esquema (mismo shape,
misma UI) filtrado por tipo — evita tres esquemas duplicados. `mapPoint` es documento
independiente: el mapa 3D futuro consume los mismos puntos. Todas las imágenes con
`alt` obligatorio y hotspot. i18n ES/EN con `@sanity/document-internationalization`
(fase 3, la arquitectura lo contempla desde el día uno).

---

## 8. Estrategia de Animaciones

**Reparto de responsabilidades (sin solapamientos):**

| Herramienta | Responsabilidad exclusiva |
|---|---|
| **Lenis** | Smooth scroll global, sincronizado con el ticker de GSAP |
| **GSAP + ScrollTrigger** | Coreografía de scroll: parallax, sticky/pin, image reveal por clip-path, scrubbing, horizontal scroll |
| **Framer Motion** | Micro: hovers, transiciones de página (`AnimatePresence`), navbar, acordeones |
| **Motion One** | **Descartado** — redundante con los dos anteriores; menos deps = mejor |
| **R3F/Three/Drei** | Solo el mapa (fase 4); cargado lazy, nunca en el bundle inicial |

**Tokens de movimiento** (en `src/motion/tokens.ts` — nada de valores mágicos):
- Duraciones: `fast 0.3s · base 0.6s · slow 1.0s · cinematic 1.6s`
- Easing única de marca: `cubic-bezier(0.22, 1, 0.36, 1)` (expo-out suave)
- Desplazamientos de entrada ≤ 24px. Parallax ≤ 8% de la altura de la imagen.

**Vocabulario permitido:** fade-up sutil, text reveal por líneas (máscara), image
reveal por clip-path/escala 1.06→1, parallax lento, sticky sections en Discover,
horizontal scroll en Experiences, hairlines que se dibujan. **Prohibido:** bounces,
rotaciones, partículas, cursor custom pesado, cualquier cosa que se note antes que
el contenido. `prefers-reduced-motion` respetado al 100% (todo degrada a opacidad).

---

## 9. Arquitectura React

- **Vite + React 18 + TS strict + Yarn.** SPA con `react-router` v7, rutas lazy.
- **SEO:** meta/OG por ruta vía helper `seo.ts` + `react-helmet-async`; sitemap y
  robots generados en build; JSON-LD (`Organization`, `Event`, `Article`,
  `TouristAttraction`). Prerender de rutas estáticas con `vite-prerender` evaluado en
  fase 3 si el SEO orgánico lo exige (la arquitectura no lo impide).
- **Estado:** el servidor de contenido es la única fuente — TanStack Query sobre
  `ContentProvider` (cache, revalidación). Estado de UI local con hooks. **Sin Redux.**
- **Providers en raíz:** `ThemeProvider` → `SmoothScrollProvider` → `ContentProvider`
  → `Router`.
- **Rendimiento:** hero con `priority` + `fetchpriority=high`; todo lo demás lazy;
  fonts subset + `font-display: swap` con fallback métrico (CLS ≈ 0); R3F y GSAP
  plugins en chunks separados; imágenes AVIF-first con `sizes` reales por breakpoint.
- **Presupuesto de página (home):** JS inicial < 150 KB gz, LCP < 2s en 4G,
  CLS < 0.05, INP < 200ms — medido con Lighthouse CI en cada build.

**Pipeline de imágenes** (`yarn images`):
`Images/` (fuente, fuera del repo web) → `scripts/images.mjs` (Sharp) →
`public/images/<categoría>/` en AVIF/WebP/JPEG × 480/768/1200/1600/2200 +
`manifest.json` (dimensiones, LQIP, dominante). Incremental: solo procesa archivos
nuevos/modificados (hash). La categoría se infiere de subcarpetas en `Images/` —
**recomendación: organiza las fotos fuente en subcarpetas por tema** (`hero/`,
`architecture/`, `dining/`…) y el pipeline hace el resto. Documentado en
`docs/IMAGES.md`.

---

## 10. Roadmap por Fases

**Fase 0 — Fundación (esta semana)**
Scaffold Vite+TS+Tailwind, tokens de diseño, tipografía, `Picture` + pipeline de
imágenes, Lenis+GSAP+Framer configurados, capa de contenido local tipada, Navbar/Footer.

**Fase 1 — Home editorial**
Las 8 secciones del home con contenido real/placeholder curado. Transiciones de
página. SEO base. *Milestone: el home se siente como el sitio final.*

**Fase 2 — Mundos**
Retail, Dining, Architecture, Art, Wellness, Events, Visit + páginas de detalle.
Journal (índice + artículo). Mapa con imagen placeholder tras `MapProvider`.

**Fase 3 — CMS y contenido**
Sanity Studio, esquemas, migración del JSON local, implementación
`sanity/ContentProvider`, i18n ES/EN, Lighthouse CI y hardening de rendimiento.

**Fase 4 — Inmersión**
Mapa 3D en R3F (mismo `MapProvider`, cero cambios de UI), hero en video,
microinteracciones finas, prerender/SEO avanzado si aplica.

---

## Pendientes del cliente

1. **Imágenes:** la carpeta `Images/` está vacía. Depositar fotografía (idealmente en
   subcarpetas por tema) para curaduría y pipeline.
2. **Aprobación de este documento** para iniciar Fase 0.
3. (Opcional, fase 2+) Decisión sobre licencia tipográfica display (Canela / GT Sectra)
   — arrancamos con Fraunces sin costo.
