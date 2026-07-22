import { Seo } from '../lib/seo'
import { DiscoverBlocks } from '../components/sections/DiscoverBlocks'
import { EditorialIntro } from '../components/sections/EditorialIntro'
import { EventsStrip } from '../components/sections/EventsStrip'
import { FeaturedExperiences } from '../components/sections/FeaturedExperiences'
import { HeroCinematic } from '../components/sections/HeroCinematic'
import { JournalFeed } from '../components/sections/JournalFeed'
import { VisitPreview } from '../components/sections/VisitPreview'
import {
  useArticles,
  useEvents,
  useExperiences,
  usePage,
  usePages,
  useSiteSettings,
  useVisitInfo,
} from '../content/hooks'
import type { PageId } from '../content/types'

/** Orden narrativo de los mundos en la sección Discover. */
const DISCOVER_ORDER: PageId[] = ['retail', 'dining', 'architecture', 'art', 'wellness']

export default function Home() {
  const { data: settings } = useSiteSettings()
  const { data: homePage } = usePage('home')
  const { data: pages } = usePages()
  const { data: experiences } = useExperiences()
  const { data: events } = useEvents()
  const { data: articles } = useArticles()
  const { data: visitInfo } = useVisitInfo()

  const discoverPages = DISCOVER_ORDER.map((id) => pages?.find((page) => page.id === id)).filter(
    (page) => page !== undefined,
  )

  return (
    <>
      <Seo description={settings?.heroTagline} />

      {settings && (
        <HeroCinematic
          title={settings.heroTitle}
          tagline={settings.heroTagline}
          image={settings.heroImage}
          ctaLabel="Discover"
          ctaTo="/discover"
        />
      )}

      {homePage && (
        <EditorialIntro
          eyebrow="Nuestra historia"
          title="Un pueblo, no un mall."
          paragraphs={homePage.intro}
          image={homePage.hero}
        />
      )}

      {discoverPages.length > 0 && <DiscoverBlocks pages={discoverPages} />}

      {experiences && <FeaturedExperiences experiences={experiences.filter((e) => e.featured)} />}

      {events && <EventsStrip events={events.filter((e) => e.featured)} />}

      {articles && <JournalFeed articles={articles.filter((a) => a.featured)} />}

      {visitInfo && <VisitPreview visitInfo={visitInfo} />}
    </>
  )
}
