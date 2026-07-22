import type { ImageRef } from '../../content/types'
import { LinkCTA } from '../primitives/LinkCTA'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface HeroCinematicProps {
  title: string
  tagline: string
  image: ImageRef
  ctaLabel: string
  ctaTo: string
}

/** Portada fullscreen: imagen a sangre, título enorme, una frase, un CTA. */
export function HeroCinematic({ title, tagline, image, ctaLabel, ctaTo }: HeroCinematicProps) {
  return (
    <section className="relative h-svh w-full overflow-hidden">
      <ResponsivePicture
        image={image.imageId}
        alt={image.alt}
        priority
        sizes="100vw"
        className="absolute inset-0 block h-full w-full"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 px-(--spacing-gutter) pb-16 text-bone">
        <Text variant="eyebrow" className="!text-bone/70">
          Los Cabos · Baja California Sur
        </Text>
        <Text as="h1" variant="display" className="mt-4">
          {title}
        </Text>
        <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Text variant="lead" className="max-w-md !text-bone/90">
            {tagline}
          </Text>
          <LinkCTA to={ctaTo} className="text-bone">
            {ctaLabel}
          </LinkCTA>
        </div>
      </div>
    </section>
  )
}
