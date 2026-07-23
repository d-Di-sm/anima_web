# ÁNIMA VILLAGE — Reporte de Fase 1
**Cierre: 22 julio 2026** · Commit: `feat: align Anima experience with official brand system`

## 1. Objetivo de la fase

Convertir el home estructural de Fase 0 en una experiencia editorial inmersiva y, tras la entrega de los documentos oficiales (Brand Guidelines, About, Marketing Tools), **alinear todo el sitio con el sistema de marca real de Ánima Village**: identidad gráfica, navegación, contenido factual, voz y la regla rectora de evitar el ruido visual.

## 2. Cambios visuales

- **Paleta oficial completa**: 6 Pantones (ink `#4B3D2A`, clay, sand, olive, sage, ochre) vía roles semánticos; superficie `#F4EFE7` como extensión digital aprobada (muestreada del propio manual, no séptimo color oficial). Combinaciones WCAG documentadas en `proposals/brand-tokens.css`; focus ring en olive (AA).
- **`<BrandLogo />`** en navbar y footer: placeholder marcado (`data-brand-placeholder`), área de seguridad 50% integrada, hereda `currentColor` para el contraste automático del navbar. El footer abandonó el wordmark decorativo gigante. ⚠️ **Official vector logo required before production release.**
- Footer sobre superficie inversa `ink` — la única superficie oscura avalada por el manual (BG p.20).
- Indicador de scroll del hero ahora estático (nada parpadea).
- Dark mode retirado como elemento visible y narrativo; `ThemeProvider` queda como capacidad técnica inerte, sin toggle ni composiciones oscuras.

## 3. Cambios de contenido

- **Directorio de marcas real** con estados `open` (29) / `temporarilyFeatured` (1) / `comingSoon` (11) / `unverified` (8, ocultas); pop-ups fuera de vigencia no se muestran (Las Venenosas expiró 31/mar). Detalle: `BRAND-DIRECTORY-VERIFICATION.md`.
- **Programación real** (MT p.18): mercado orgánico, Yoga con Emilia, Tai Chi con Guillermo Ruiz, Breathwork con Alfredo, Sound Healing con Erin, música al atardecer, cine al aire libre, talleres; registro vía @animavillagecabo.
- **Arte Abierto + Abraham Cruzvillegas** como contenido temporal (`validUntil`).
- **Frases oficiales de submarca** como taglines de los mundos (Wellness/Nature/Art) y "People attract people." como titular de Community & Programming.
- Hero con claim oficial adaptado: "Un lugar al que llegas, exploras y vuelves." ("Donde el desierto aprende a respirar" retirado del hero; evaluable como línea secundaria).
- Datos corregidos: Cabo del Sol, horario retail 11–21 centralizado, IG @animavillagecabo; eliminados email/teléfono/km/parking no confirmados. Nada B2B en páginas públicas.
- Trazabilidad: `SourceMeta` (source/lastVerifiedAt/status/validFrom/validUntil) y procedencia `official-copy` / `editorial-proposal` en toda la capa de contenido.

## 4. Cambios técnicos

- Sistema de motion: tokens/presets/hooks (`useReducedMotion`, `useScrollDirection`, `useSectionTheme`, `useGsapContext` con limpieza automática, sync Lenis↔ScrollTrigger).
- Reparto sin solapamiento: Lenis (scroll) · GSAP scrub (hero/intro) · Framer `LazyMotion` estricto (reveals y UI).
- GSAP fuera del bundle inicial; Framer reducido a `domAnimation`.
- Analytics desacoplado (`src/lib/analytics.ts`, 9 eventos tipados, sink intercambiable, sin PII, sin integraciones).
- Nuevos tipos de dominio: `Brand`, `Program`, `SourceMeta`, `CopyProvenance`; `PageId` extensible (Community podrá ser sección propia sin refactor).
- `EventsStrip` sustituido por `ProgrammingStrip`; nuevo `BrandDirectory`.

## 5. Navegación definitiva (aprobada, opción A)

`Discover · Retail · Dining · Art & Culture · Wellness · Nature · Programming · Visit`
Journal en home/footer/menú móvil. **Architecture** fuera del navbar con presencia editorial (intro, Discover, Nature, Journal, ruta `/architecture` viva). **Community** transversal. `/events` es alias de `/programming`. Etiquetas en el idioma del prototipo; i18n en Fase 3.

## 6. Coreografía por sección (regla: Ánima evita el ruido visual)

| Sección | Coreografía |
|---|---|
| Hero | Entrada: imagen se asienta (1.06→1) + título/frase escalonados desde máscara. Scrub: parallax 8%, velo de salida. Indicador estático. |
| Intro/About | Título desde máscara, párrafos por bloques, imagen con clip-reveal + parallax mínimo. |
| Discover | Sticky-stack nativo (el scroll ES la transición entre mundos): sin scroll-jacking; vertical natural en <768px. |
| Community & Programming | Scroller horizontal manual con controles accesibles, sin autoavance, siguiente pieza asomando. |
| Journal | Máscaras de imagen + jerarquía 1+2 asimétrica. |
| Visit/Mapa | Marcadores discretos sincronizados hover/focus/lista, filtros por categoría. |
| Transición de página | Fade-in simple; scroll restoration vía Lenis. |

Nada parpadea, nada autoavanza, nada persigue al cursor; sin partículas, loaders, audio ni video.

## 7. Decisiones responsive

1440/1280: grid 12 col, nav completa, sticky Discover. 768: menú móvil, sticky activo, sin overflow. 390: Discover vertical (72svh), display 56px sin cortes, scrollers 82vw con siguiente pieza visible, targets táctiles ampliados en footer y botón Menú. Sin overflow-x en ningún breakpoint (verificado).

## 8. Accesibilidad

Un `h1` por página y jerarquía verificada · menú móvil `role=dialog` con Escape, bloqueo de scroll y retorno de foco · scrollers `role=region` + teclado · botones prev/next con `aria-label` y estados disabled · foco visible global (outline olive AA) · `prefers-reduced-motion` en tres capas (MotionConfig, GSAP `enabled=false`, Lenis no instanciado) · alt contextual en todas las imágenes · contraste: cuerpo solo en combinaciones AA/AAA documentadas · nada esencial depende del hover.

## 9. Rendimiento

Bundle inicial **125.3 KB gzip** (Fase 0: 164 → objetivo <150 ✅). Home lazy 50 KB; GSAP y manifiesto fuera del chunk inicial. LCP = hero AVIF `fetchpriority=high` (343 KB @2200px). CLS 0 por dimensiones intrínsecas. Imágenes 95.1% más ligeras que los originales.

## 10. Datos temporales (con `SourceMeta`)

Horario retail (`periodic`, MT) · programación y facilitadores (`periodic`, MT p.18) · exposición Cruzvillegas (`time-sensitive`, hasta 2026-12-31 por verificar) · Las Venenosas (`validUntil` 2026-03-31 — hoy oculta) · directorio de marcas (`periodic` + 8 `unverified`) · posiciones del mapa (`pending`).

## 11. Copy: oficial vs. propuesta

`official-copy` (textual o adaptado): claim del hero, intro About, taglines de Retail/Art/Wellness/Nature/Programming/Visit/Discover, "People attract people.", FAQ, direcciones. `editorial-proposal` (creativo, sobrio, revisable): taglines de Dining/Journal, 2 de 3 artículos, experiencias de Discover, taglines menores de programación y venues sin frase oficial.

## 12. Assets faltantes

Ver `PRODUCTION-ASSET-REGISTER.md` (11 ítems). **P0:** wordmark SVG, tipografía oficial + licencia, lista vigente de marcas, dominio definitivo. **P1:** símbolos de submarca, ilustración botánica del mapa, manual §04, favicon, contacto público.

## 13. Riesgos abiertos

1. Logo placeholder en producción si no llega el SVG (bloqueo P0).
2. Tipografía provisional: la oficial podría cambiar métricas y ritmo tipográfico.
3. 8 marcas `unverified` — el directorio público podría estar incompleto.
4. Dominio sin confirmar (canonical/OG apuntan a animavillage.com).
5. Contenido temporal sin proceso de actualización hasta Sanity (Fase 3).
6. Validación visual limitada por el entorno del panel (rAF pausado en pestañas ocultas): el timing fino de navbar-hide y sticky en movimiento se verificó por lógica/DOM; conviene una pasada humana con el panel abierto.

## 14. Capturas

Compartidas en la conversación de cierre (hero desktop 1440 y móvil 390 con identidad aplicada, Retail con directorio, secciones del home, menú móvil, footer). El servidor local queda activo en `http://localhost:5410` para revisión directa.

## 15. Próximos pasos recomendados (Fase 2, a definir)

Páginas internas completas (fichas de venue/detalle de programa/artículo con plantilla editorial) · integración de los assets oficiales cuando lleguen (logo, tipografía, ilustración del mapa) · resolución de `unverified` con el cliente · Sanity + flujo de actualización de datos temporales · i18n ES/EN · símbolos de submarca en sus 4 ámbitos · página de leasing/partnerships (contenido B2B ya clasificado).
