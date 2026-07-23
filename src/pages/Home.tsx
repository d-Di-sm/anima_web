import { buildDestinationJsonLd, Seo } from '../lib/seo'
import { DiscoverBlocks } from '../components/sections/DiscoverBlocks'
import { EditorialQuote } from '../components/editorial/EditorialQuote'
import { EditorialIntro } from '../components/sections/EditorialIntro'
import { HeroCinematic } from '../components/sections/HeroCinematic'
import { WorldRibbon } from '../components/sections/WorldRibbon'
import { JournalFeed } from '../components/sections/JournalFeed'
import { ProgrammingStrip } from '../components/sections/ProgrammingStrip'
import { VisitPreview } from '../components/sections/VisitPreview'
import {
  useArticles,
  useMapPoints,
  usePage,
  usePages,
  usePrograms,
  useSiteSettings,
  useVisitInfo,
} from '../content/hooks'
import type { PageId } from '../content/types'
import { useLenis } from '../app/providers/SmoothScrollProvider'
import { useScrollTriggerSync } from '../motion/useGsap'

/**
 * Estructura del home aprobada (auditoría, jul 2026):
 * Hero → Introducción/About → Discover the Village (Retail · Dining ·
 * Art & Culture · Wellness · Nature como paneles) → Community & Programming →
 * Journal → Visit + Mapa → Footer. La arquitectura vive en la intro, Discover,
 * Nature y Journal — no como sección propia.
 */
const DISCOVER_ORDER: PageId[] = ['retail', 'dining', 'art', 'wellness', 'nature']

export default function Home() {
  const { data: settings } = useSiteSettings()
  const { data: homePage } = usePage('home')
  const { data: pages } = usePages()
  const { data: programs } = usePrograms()
  const { data: articles } = useArticles()
  const { data: visitInfo } = useVisitInfo()
  const { data: mapPoints } = useMapPoints()

  // El home usa scrub (GSAP): mantiene ScrollTrigger en fase con Lenis.
  useScrollTriggerSync(useLenis())

  const discoverPages = DISCOVER_ORDER.map((id) => pages?.find((page) => page.id === id)).filter(
    (page) => page !== undefined,
  )

  return (
    <>
      <Seo
        description={settings?.heroTagline}
        path="/"
        imageId={settings?.heroImage.imageId}
        jsonLd={settings && visitInfo ? buildDestinationJsonLd(settings, visitInfo) : undefined}
      />

      {settings && (
        <HeroCinematic
          title={settings.heroTitle}
          tagline={settings.heroTagline}
          image={settings.heroImage}
          ctaLabel="Discover"
          ctaTo="/discover"
          nextSectionId="pausa"
        />
      )}

      {homePage?.quote && <EditorialQuote id="pausa" quote={homePage.quote.text} />}

      {homePage && (
        <EditorialIntro
          id="intro"
          eyebrow="Ánima Village · Cabo del Sol"
          title={homePage.tagline}
          paragraphs={homePage.intro}
          image={homePage.hero}
        />
      )}

      {/* PROTOTIPO idea ①: índice cinético de mundos, scrubbed por scroll. */}
      <WorldRibbon />

      {discoverPages.length > 0 && <DiscoverBlocks pages={discoverPages} />}

      {programs && <ProgrammingStrip programs={programs.filter((p) => p.featured)} />}

      {articles && <JournalFeed articles={articles.filter((a) => a.featured)} />}

      {visitInfo && <VisitPreview visitInfo={visitInfo} mapPoints={mapPoints} />}
    </>
  )
}
