> **Estado (22 jul 2026):** brechas #1-#17 atendidas en Fase 1 salvo las que dependen de assets del cliente (logo SVG, tipografía oficial, lista vigente de marcas, secciones faltantes del manual) — seguimiento en `PRODUCTION-ASSET-REGISTER.md`. Este documento se conserva como registro del diagnóstico.

# ÁNIMA — Reporte de Brechas: Fase 0/1 vs. Documentos Oficiales
Estados: ✅ `compliant` · 🟨 `partially-compliant` · 🟥 `non-compliant` · ❓ `requires-confirmation`
Prioridad: P1 (antes de continuar Fase 1) · P2 (dentro de Fase 1) · P3 (fases posteriores)

| # | Área | Estado | Situación actual → Regla oficial → Cambio recomendado | Riesgo | Esfuerzo | Prior. |
|---|---|---|---|---|---|---|
| 1 | **Logo** | 🟥 | Wordmark reconstruido como texto HTML ("ÁNIMA" en Fraunces). El logo oficial tiene dibujo propio (acento plano, proporciones regladas, BG p.5–6) y prohibiciones estrictas (p.17). → Usar asset oficial vía `<BrandLogo />`; placeholder marcado mientras llega el SVG. | Alto (identidad) | Bajo | P1 |
| 2 | **Paleta** | 🟥 | Tokens inventados (#1A1815, #CBB99A, #27414A, #B0623C…). → Adoptar los 6 Pantones oficiales (BG p.19) con roles semánticos; `#F4EFE7` como superficie (extensión aprobable); eliminar sea/dusk. Propuesta lista en `proposals/brand-tokens.css`. | Alto | Medio | P1 |
| 3 | **Tipografía** | ❓ | Fraunces + Inter (elección propia). El manual no incluye su sección tipográfica (ausente del PDF). → Solicitar tipografía oficial y licencia; interina propuesta: display serif clásica (EB Garamond) + Inter para UI, centralizado en tokens. Decisión del cliente. | Medio | Bajo (tokens) | P1 |
| 4 | **Copy** | 🟨 | Textos propios, tono compatible pero no oficial. → Migrar a mensajes oficiales (About/MT/BG) + marcar propuestas; ver VOICE-AND-TONE.md. | Medio | Medio | P2 |
| 5 | **Hero** | 🟨 | Imagen real del shooting ✅, composición y silencio ✅; título es el wordmark en HTML (ver #1) y tagline inventada. → Logo oficial + tagline oficial/aprobada. | Medio | Bajo | P2 |
| 6 | **Navbar / Categorías** | 🟨 | Discover·Retail·Dining·Architecture·Art·Wellness·Events·Visit. Pilares oficiales: Elevated Brands·Restaurants·Art & Culture·Wellness·Nature·Community (MT p.16). "Architecture" no es pilar oficial; faltan Nature y Community; "Events" se llama "Programming" en los documentos. → Propuesta en §Conflictos (decisión del cliente). | Medio | Medio | P1 (decisión) / P2 (cambio) |
| 7 | **Footer** | 🟨 | Estructura ✅; pero IG equivocado (ver #12), email inventado, y wordmark gigante en HTML (ver #1). → Corregir datos; wordmark como asset o tipografía neutral hasta tenerlo. | Medio | Bajo | P2 |
| 8 | **Imágenes** | ✅ | Las 27 fotos son del shooting oficial y cumplen la dirección fotográfica (hora dorada, materia, personas discretas). Curaduría refinada en IMAGE-CURATION.md. | Bajo | — | — |
| 9 | **Content Provider** | ✅ | Arquitectura desacoplada intacta; solo cambian los datos. Extensión pendiente: campos `lastVerifiedAt/source/status` para datos periódicos. | Bajo | Bajo | P2 |
| 10 | **Datos de tiendas** | 🟥 | 5 venues de muestra con copy inventado. → Directorio real (28–33 marcas, según lista vigente ❓), con "primera tienda en México" para Rag & Bone y Zimmermann; categorías del directorio oficial (Women/Men/Kids/Beauty/…, MT p.19) como filtros en Retail. | Alto (datos públicos) | Medio | P2 |
| 11 | **Eventos** | 🟥 | 3 eventos ficticios. → Programación real siempre-activa + rotativa (MT p.18) con facilitadores; registro vía IG; sample data claramente `periodic`. | Alto | Medio | P2 |
| 12 | **Social/contacto** | 🟥 | IG apunta a "animaloscabos" (inexistente/incorrecto) y email hola@animaloscabos.com inventado. → @animavillagecabo (oficial); email pendiente ❓. | Alto (error público) | Trivial | P1 |
| 13 | **Journal** | 🟨 | Estructura ✅; artículos ficticios pero anclados en temas reales. → Reescribir sobre hechos: Cruzvillegas/Arte Abierto, apertura dic 2025, oficios del ladrillo (pendiente validar con cliente). | Bajo | Medio | P2 |
| 14 | **Mapa** | 🟨 | Foto aérea + 6 puntos placeholder. Existe ilustración botánica oficial (MT p.16) y nombres reales de lugares (Pasaje del Atardecer, Jardín Arte Abierto). → Solicitar ilustración; renombrar puntos con lugares reales. | Medio | Bajo | P2/P3 |
| 15 | **Iconografía** | 🟨 | Sin iconos propios (✅ no se inventaron); pero los 4 símbolos de submarca no están integrados. → Integrarlos SOLO en sus 4 ámbitos, con asset oficial (❓ pendiente vectorial). | Medio | Bajo | P3 |
| 16 | **Dark mode** | 🟥 (como está) | "Modo atardecer" inventado sin respaldo. El manual solo avala superficies oscuras `#4B3D2A` con marfil (BG p.20). → Retirar el tema oscuro custom; mantener la capacidad técnica no expuesta; si algún día se activa, construirlo con ink/marfil oficiales. Decisión del cliente. | Bajo | Trivial | P2 |
| 17 | **SEO / metadatos** | 🟨 | JSON-LD y metas funcionan, pero con datos inventados (dirección genérica, horarios 10–22, email). → Horario oficial 11–21, Cabo del Sol, animavillage.com como referencia canónica ❓ (confirmar dominio del nuevo sitio), sin teléfono hasta confirmación. | Alto (datos públicos) | Bajo | P1 |

## Conflictos arquitectura previa ↔ brand guidelines (requieren decisión)

**C1 — Navegación vs. pilares.** La IA aprobada (8 ítems) no coincide con los 6 pilares oficiales. Opciones:
- **A (recomendada):** conservar 8 ítems renombrando y reequilibrando: `Discover · Tiendas (Retail) · Restaurantes (Dining) · Arte & Cultura · Wellness · Naturaleza · Programación (Events) · Visita`. "Architecture" deja de ser destino de navegación y se convierte en categoría editorial del Journal/Discover (la fotografía arquitectónica sigue protagonizando). "Community" se manifiesta transversalmente en Programación y Journal, no como página propia.
- **B:** mantener la nav actual y mapear pilares solo en contenido. Menor fricción, menor fidelidad.
- **C:** nav de 6 pilares exactos + Visit. Máxima fidelidad, pero "Nature" y "Community" hoy tienen poco contenido propio.

**C2 — Sitio editorial vs. sitio-directorio.** El mockup oficial del website (MT p.19) muestra un modelo directorio+blog sencillo. La arquitectura aprobada es editorial inmersiva. No son excluyentes: se propone mantener la experiencia editorial y **absorber el modelo oficial como capa funcional** (directorio filtrable en Retail con las categorías oficiales; Journal cumple el rol de Blog). Confirmar que el cliente desea la versión editorial como sitio principal en animavillage.com.

**C3 — "Modo atardecer"** (ver #16): eliminar o mantener oculto. Recomendación: oculto.

**C4 — Tipografía interina** (ver #3): mantener Fraunces vs. cambiar a serif clásica interina. Recomendación: cambiar a EB Garamond (más cercana al carácter garalda de todas las piezas oficiales) hasta recibir la oficial.

## Qué NO se toca (cumple)

Arquitectura de providers, pipeline de imágenes, sistema de motion (el minimalismo coreográfico es coherente con "free of visual noise"), accesibilidad, rendimiento, estructura de secciones del home (hero → intro → mundos → experiencias → programación → journal → visita).
