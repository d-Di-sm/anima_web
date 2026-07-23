import { m } from 'framer-motion'
import { Link } from 'react-router'
import type { PageContent, PageId } from '../../content/types'
import { track } from '../../lib/analytics'
import { fadeUp, stagger } from '../../motion/presets'
import { DUR, EASE, VIEWPORT_ONCE } from '../../motion/tokens'
import { SubBrandMark, type SubBrandType } from '../brand/SubBrandMark'
import { type FieldTone } from '../editorial/EditorialSplit'
import { BrandLogo } from '../primitives/BrandLogo'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

/**
 * Discover the Village — dirección aprobada sobre el prototipo:
 *
 *  · Retail (01) → pliego fotográfico con placa marfil (la foto respira).
 *  · Dining (02), Art (03), Wellness (04), Nature (05) → split del manual
 *    (BG pp. 9-16): fotografía + campo de color sólido con símbolo, frase y
 *    wordmark pequeño. El lado del campo alterna para crear ritmo.
 *
 * PROTOTIPO — Idea ③: el campo de color no aparece de golpe, se REVELA con una
 * máscara (clip-path) que barre desde la costura con la fotografía hacia afuera.
 * Refuerza "la paleta como estructura". En reduced-motion el campo queda pleno.
 *
 * Dining no lleva símbolo (no existe uno oficial y no se inventa): en su
 * split el título Cardo ocupa el lugar del sello.
 */
type PanelKind = 'photo' | 'split'

const WORLD_PANEL: Partial<
  Record<PageId, { kind: PanelKind; tone: FieldTone; symbol?: SubBrandType; reverse?: boolean }>
> = {
  retail: { kind: 'photo', tone: 'ivory' },
  dining: { kind: 'split', tone: 'ochre', reverse: true },
  art: { kind: 'split', tone: 'sage', symbol: 'art' },
  wellness: { kind: 'split', tone: 'clay', symbol: 'wellness', reverse: true },
  nature: { kind: 'split', tone: 'olive', symbol: 'nature' },
}

/** Fondo y texto del campo, separados: el fondo vive en la capa que hace el wipe. */
const FIELD_BG: Record<FieldTone, string> = {
  ivory: 'bg-surface',
  sand: 'bg-sand',
  clay: 'bg-clay',
  sage: 'bg-sage',
  ochre: 'bg-ochre',
  olive: 'bg-olive',
  brown: 'bg-surface-inverse',
}
const FIELD_TEXT: Record<FieldTone, string> = {
  ivory: 'text-content',
  sand: 'text-ink',
  clay: 'text-ink',
  sage: 'text-ink',
  ochre: 'text-ink',
  olive: 'text-ivory',
  brown: 'text-ivory',
}

const Eyebrow = ({ index, title, className }: { index: number; title: string; className?: string }) => (
  <span className={`font-sans text-[0.625rem] font-medium uppercase tracking-[0.3em] ${className ?? ''}`}>
    {String(index + 1).padStart(2, '0')} — {title}
  </span>
)

const ExploreCue = () => (
  <span className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.3em] underline underline-offset-8 transition-opacity duration-300 group-hover:opacity-70">
    Explorar
  </span>
)

interface DiscoverBlocksProps {
  pages: PageContent[]
}

export function DiscoverBlocks({ pages }: DiscoverBlocksProps) {
  return (
    <section aria-label="Discover the Village">
      {pages.map((page, index) => {
        const panel = WORLD_PANEL[page.id] ?? { kind: 'split' as PanelKind, tone: 'sand' as FieldTone }
        const to = `/${page.id}`
        const onClick = () => track('world_select', { world: page.id })

        /* ── Pliego fotográfico: foto 90svh + placa marfil mínima ── */
        if (panel.kind === 'photo') {
          return (
            <Link key={page.id} to={to} onClick={onClick} className="group relative block h-[90svh] overflow-hidden">
              <ResponsivePicture
                image={page.hero!.imageId}
                alt={page.hero!.alt}
                sizes="100vw"
                className="absolute inset-0 block h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-[1.8s] ease-(--ease-brand) group-hover:scale-[1.02] motion-reduce:transition-none"
              />
              <m.div
                className="absolute bottom-0 left-0 max-w-sm bg-surface px-8 py-8 text-content md:bottom-(--spacing-gutter) md:left-(--spacing-gutter)"
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                variants={stagger(0, 0.1)}
              >
                <m.div variants={fadeUp}>
                  <Eyebrow index={index} title={page.title} className="text-content-muted" />
                </m.div>
                <m.div variants={fadeUp}>
                  <Text as="h3" variant="heading" className="mt-4">
                    {page.tagline}
                  </Text>
                </m.div>
                <m.div variants={fadeUp} className="mt-6">
                  <ExploreCue />
                </m.div>
              </m.div>
            </Link>
          )
        }

        /* ── Split del manual: foto + campo sólido con wipe de color ── */
        const logoTone = panel.tone === 'olive' || panel.tone === 'brown' ? 'ivory' : 'ink'
        // El campo revela desde la costura con la foto: si el campo va a la
        // izquierda (reverse), barre desde su borde derecho; si va a la
        // derecha, barre desde su borde izquierdo.
        const wipeHidden = panel.reverse ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)'

        return (
          // Sticky card stack (solo desktop): al llegar a Gastronomía (02) la
          // tarjeta se fija arriba y las siguientes (03-05) suben desde abajo
          // cubriendo el viewport, apilándose. z-index creciente = las nuevas
          // tapan a las anteriores. Tras la última, el scroll sigue normal.
          // CSS nativo: el scroll queda 1:1 (no es scroll-jacking). En móvil,
          // secuencia vertical natural (sin sticky).
          <Link
            key={page.id}
            to={to}
            onClick={onClick}
            className="group block md:sticky md:top-0"
            style={{ zIndex: index + 1 }}
          >
            <div className="grid md:h-svh md:grid-cols-12">
              <div
                className={`relative min-h-[46svh] overflow-hidden md:col-span-7 md:min-h-0 ${panel.reverse ? 'md:order-2' : ''}`}
              >
                <ResponsivePicture
                  image={page.hero!.imageId}
                  alt={page.hero!.alt}
                  sizes="(min-width: 768px) 58vw, 100vw"
                  className="absolute inset-0 block h-full w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-[1.8s] ease-(--ease-brand) group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              </div>
              <div
                className={`relative flex min-h-[52svh] flex-col items-center justify-between overflow-hidden px-8 py-14 text-center md:col-span-5 md:min-h-0 ${FIELD_TEXT[panel.tone]} ${panel.reverse ? 'md:order-1' : ''}`}
              >
                {/* Capa de color que hace el wipe (idea ③). */}
                <m.div
                  aria-hidden
                  className={`absolute inset-0 z-0 ${FIELD_BG[panel.tone]}`}
                  initial={{ clipPath: wipeHidden }}
                  whileInView={{ clipPath: 'inset(0 0 0 0)' }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: DUR.cinematic, ease: EASE }}
                />

                <m.div
                  className="relative z-10 flex flex-1 flex-col items-center justify-center gap-9"
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  variants={stagger(0.3, 0.14)}
                >
                  <m.div variants={fadeUp}>
                    <Eyebrow index={index} title={page.title} className="opacity-60" />
                  </m.div>
                  {panel.symbol ? (
                    <>
                      <m.div variants={fadeUp}>
                        <SubBrandMark type={panel.symbol} size={132} />
                      </m.div>
                      <m.div variants={fadeUp}>
                        <Text as="h3" variant="title" className="max-w-sm !text-[clamp(1.375rem,2.3vw,1.9375rem)]">
                          {page.tagline}
                        </Text>
                      </m.div>
                    </>
                  ) : (
                    <>
                      <m.div variants={fadeUp}>
                        <Text as="h3" variant="display" className="!text-[clamp(2.25rem,4.5vw,3.75rem)]">
                          {page.title}
                        </Text>
                      </m.div>
                      <m.div variants={fadeUp}>
                        <Text variant="subtitle" className="max-w-sm">
                          {page.tagline}
                        </Text>
                      </m.div>
                    </>
                  )}
                  <m.div variants={fadeUp}>
                    <ExploreCue />
                  </m.div>
                </m.div>
                <div className="relative z-10 pt-8 opacity-80">
                  <BrandLogo variant="wordmark-village" tone={logoTone} height={13} />
                </div>
              </div>
            </div>
          </Link>
        )
      })}
    </section>
  )
}
