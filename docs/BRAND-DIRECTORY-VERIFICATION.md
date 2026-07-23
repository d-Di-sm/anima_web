# ÁNIMA — Verificación del Directorio de Marcas
Fuentes comparadas: **About.pdf** (enero 2026) y **EN_Welcome Marketing Tools 2026** p.13 (métricas ene–mar 2026, presumiblemente posterior). Estados provisionales usados por la capa de contenido (`src/content/local/data.ts`); la UI pública **nunca** muestra `unverified`.

| Marca | About (ene 2026) | Marketing Tools p.13 | ¿Conflicto? | Estado provisional | Acción requerida |
|---|---|---|---|---|---|
| Abercrombie & Fitch | abierta | abierta | no | `open` | — |
| AllSaints | abierta | abierta | no | `open` | — |
| Alo Yoga | abierta ("Alo Yoga") | abierta ("Alo") | no (nombre) | `open` | Confirmar nombre comercial exacto |
| Bath & Body Works | abierta | abierta | no | `open` | — |
| Birkenstock | abierta | abierta | no | `open` | — |
| Boss | abierta | abierta | no | `open` | — |
| Hugo Boss | abierta (listada aparte de Boss) | no listada | sí (presencia) | `unverified` | ¿Boss y Hugo Boss son una o dos tiendas? |
| Coach | abierta | abierta | no | `open` | — |
| Columbia | abierta | abierta | no | `open` | — |
| Cream (Café) | abierta | abierta | no | `open` | — |
| Farm Rio | abierta | abierta | no | `open` | — |
| Ferragamo | abierta | abierta | no | `open` | — |
| Golden Goose | abierta | abierta | no | `open` | — |
| Guess | abierta | abierta | no | `open` | — |
| Lululemon | abierta | abierta | no | `open` | — |
| Maje | abierta | abierta | no | `open` | — |
| Nike | abierta | abierta | no | `open` | — |
| Psycho Bunny | abierta | abierta | no | `open` | — |
| Rag & Bone (1ª en México) | abierta | abierta | no | `open` | — |
| Salomon | abierta | abierta | no | `open` | — |
| Sandro | abierta | abierta | no | `open` | — |
| Scalpers | abierta | abierta | no | `open` | — |
| Sephora | abierta | abierta | no | `open` | — |
| Sisley | abierta | abierta | no | `open` | — |
| Skims | abierta | abierta | no | `open` | — |
| Sunglass Hut | abierta | abierta | no | `open` | — |
| Zadig & Voltaire | abierta | abierta | no | `open` | — |
| Zimmermann (1ª en México) | abierta | abierta | no | `open` | — |
| Las Venenosas (pop-up) | abierta, ene–mar | abierta (pop up) | no | `temporarilyFeatured` (validUntil 2026-03-31) | Confirmar si sigue activa o hay nuevo pop-up |
| Purificación García | **coming soon** | **abierta** | **sí** | `unverified` | Confirmar estado actual |
| Victoria's Secret | **coming soon** | **abierta** | **sí** | `unverified` | Confirmar estado actual |
| MacStore | **coming soon** ("the Mac Store") | **abierta** | **sí** | `unverified` | Confirmar estado actual |
| Calvin Klein | coming soon | no listada | sí (presencia) | `unverified` | Confirmar si sigue en plan |
| Orlebar Brown | no listada | abierta (p.13) y "opening this month" (p.14) | sí (interno MT) | `unverified` | Confirmar fecha real de apertura |
| Assouline | no listada | "opening this month" (p.14, marzo) | sí (una sola fuente, mockup) | `unverified` | Confirmar |
| Colombian Corner | no listada | **en ambas listas** (abierta y próximamente) | sí (interno MT) | `unverified` | Confirmar estado |
| Brunello Cucinelli | no listada | próximamente | no (fuente única clara) | `comingSoon` | Confirmar fecha |
| Gong Cha | no listada | próximamente | no | `comingSoon` | Confirmar |
| La Lupita | no listada | próximamente | no | `comingSoon` | Confirmar |
| Marte | no listada | próximamente | no | `comingSoon` | Confirmar |
| Massimo Dutti | no listada | próximamente | no | `comingSoon` | Confirmar |
| Nieve de Olla | no listada | próximamente | no | `comingSoon` | Confirmar |
| Oysho | no listada | próximamente | no | `comingSoon` | Confirmar |
| Roche Bobois | no listada | próximamente | no | `comingSoon` | Confirmar |
| Starbucks | no listada | próximamente | no | `comingSoon` | Confirmar |
| Zara | no listada | próximamente | no | `comingSoon` | Confirmar |
| Zara Home | no listada | próximamente | no | `comingSoon` | Confirmar |

**Resumen:** 29 `open` (28 marcas + Cream) · 1 `temporarilyFeatured` · 11 `comingSoon` · 8 `unverified`.
**Regla de UI:** Retail muestra "Ya abiertas" (open + pop-up etiquetado) y "Próximamente" (comingSoon); `unverified` queda oculto hasta confirmación del cliente. La lista definitiva debe solicitarse con fecha de corte.
