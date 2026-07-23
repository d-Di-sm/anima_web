# ÁNIMA — Dirección de Arte v2: «PLIEGOS»
**23 jul 2026 · Pendiente de aprobación · Sustituye la expresión gráfica del prototipo anterior**
Moodboard: exclusivamente recortes del Graphics Standards Manual (compartido en la revisión).

---

## 1 · La dirección de arte propuesta

**El sitio es una publicación de Conway+ desplegada en scroll: una secuencia de *pliegos*.**

Releyendo las 39 páginas como objeto —no como texto— el manual revela cinco leyes que el prototipo anterior solo cumplía a medias:

1. **El texto casi nunca vive sobre la fotografía.** En todo el manual, las frases viven sobre campos de color o sobre papel; la foto respira sola. → La web deja de escribir sobre las imágenes salvo el mínimo del hero.
2. **Una idea por pliego.** Cada página del manual es UNA cosa: un símbolo, un espécimen, una aplicación, una foto. → Cada sección del sitio se reduce a una sola idea con aire desmedido.
3. **El peso nunca lo lleva el titular.** Lo llevan el color pleno, el símbolo-sello y la fotografía; la tipografía es serena incluso en el espécimen gigante. → Titulares discretos, Cardo regular, cero display-gigante.
4. **El ritmo del manual es de contraste duro:** portada olive pleno → papel marfil casi vacío → espécimen → aplicación fotográfica → campo de color. Nunca foto-texto-foto-texto. → El home alterna tipos de pliego, no plantillas repetidas.
5. **El logo siempre es pequeño.** Firma, no protagonista.

La sensación objetivo es la de Miami Design District —presencia, calma, confianza— lograda **solo** con material de Ánima: sus seis tierras, su papel marfil, sus cuatro sellos, su Cardo, su fotografía de hora dorada.

## 2 · Decisiones que cambian

| Antes (prototipo split) | Ahora (PLIEGOS) |
|---|---|
| Hero split foto/campo sand | **Hero portada**: fotografía a pantalla completa, contemplativa; solo logo (navbar), una frase abajo a la izquierda, CTA discreto, indicador. Scrim mínimo (⅓ inferior al 30%) — se confía en la foto |
| Navbar que se oculta al bajar | **Navbar permanente de 3 estados**: transparente sobre el hero → al pasar ~96 px se materializa (marfil + blur ligero + hairline + altura reducida + tinta café) → siempre visible; vuelve a transparente al regresar al hero. Transición suave, sin saltos |
| Discover: 5 splits idénticos sticky | **Suite de pliegos con ritmo**: Retail = pliego fotográfico (foto enorme + placa marfil mínima) · Dining = pliego de color (ochre pleno, solo tipografía) · Art = pliego de sello (sage + brochazo ENORME) · Wellness = split clásico foto/clay con liebre (la firma del manual se conserva una vez) · Nature = foto plena → banda olive con planta. Sin sticky: scroll editorial natural |
| Community: banda con símbolo mediano | **Sello como marca de agua gigante** tono-sobre-tono en el campo olive, frase encima |
| Secciones con peso uniforme | **Gran pausa** tras el hero: pliego marfil casi vacío con la frase oficial del espécimen ("The space between heaven and earth…") como única tinta |
| Overlays de tinta en cada foto | Fotos sin velos (excepto el mínimo del hero) |

Se conservan (ya eran fieles): Cardo/Inter, paleta exacta, Journal-revista, footer-aplicación, matriz de contraste, animación invisible.

## 3 · Componentes a rediseñar

`Navbar` (comportamiento 3 estados, sin hide) · `HeroCinematic` (portada) · `DiscoverBlocks` (pliegos heterogéneos) · `EditorialQuote` (nuevo — pliego de pausa) · `ProgrammingStrip` (watermark) · `Footer` (sellos +tamaño) · Journal solo escala del lead. Sin componentes nuevos adicionales: los pliegos se resuelven con `EditorialSplit`, campos y `SubBrandMark` existentes.

## 4 · Wireframes

```
HERO portada                 PAUSA (pliego marfil)          DISCOVER · suite de pliegos
┌───────────────────┐        ┌───────────────────┐    R ┌───────────────────┐
│ ÁNIMA   nav (ivory)│        │                   │      │  FOTO 90svh       │
│                   │        │                   │      │ ┌placa marfil┐    │
│     FOTOGRAFÍA    │        │  "The space       │      │ │01 Retail…  │    │
│      100svh       │        │   between heaven  │      │ └────────────┘    │
│                   │        │   and earth…"     │    D ┌───────────────────┐
│ 01·Cabo del Sol   │        │      (Cardo it.)  │      │ OCHRE PLENO       │
│ Frase Cardo       │        │        ──         │      │  Gastronomía      │
│ DISCOVER →     │  │        │                   │      │  frase · CTA      │
└────────────────┴──┘        └───────────────────┘    A ┌───────────────────┐
                                                        │ SAGE   ✎ ENORME   │
SUBMARCA Community            JOURNAL (sin cambios)     │  frase · CTA      │
┌───────────────────┐                                 W ┌─────────┬─────────┐
│ OLIVE              │                                  │ FOTO    │CLAY 🐇  │
│   👥 watermark 45svh│                                 │         │frase·CTA│
│ "A crossroad of…"  │                                N ┌─────────┴─────────┐
│ People attract…    │                                  │ FOTO cardón 70svh │
└───────────────────┘                                   ├───────────────────┤
                                                        │ OLIVE 🌿 frase CTA│
                                                        └───────────────────┘
```

## 5 · Moodboard

Nueve recortes del manual (pp. 9, 12, 14, 16, 23, 26, 31, 35, 37): splits de submarca clay/sage/olive, espécimen Cardo, image tone, totes, editorial en arena, bolsas olive. **Ninguna referencia externa.**

## 6 · Por qué esto SÍ es Ánima

Si se oculta el logo, el sitio se reconoce por: **el papel marfil #F4EFE7 con líneas finas** (la retícula del manual), **los campos plenos de las seis tierras Pantone** construyendo el ritmo, **los cuatro sellos a escala de aplicación** (tote, bolsa, watermark), **Cardo serena con itálicas**, **fotografía de hora dorada sin velos**, y **el silencio como material**. El prototipo anterior traducía las páginas de submarca correctamente pero con ritmo uniforme y texto compitiendo con la foto; PLIEGOS toma la alternancia dura del manual completo —su portada, su papel, sus especímenes, sus aplicaciones— y la despliega en scroll. Es el manual evolucionando a web, no una web premium con la paleta de Ánima.
