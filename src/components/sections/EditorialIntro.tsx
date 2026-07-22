import type { ImageRef } from '../../content/types'
import { ResponsivePicture } from '../primitives/ResponsivePicture'
import { Text } from '../primitives/Text'

interface EditorialIntroProps {
  eyebrow: string
  title: string
  paragraphs: string[]
  image?: ImageRef
}

/** Dos columnas asimétricas: texto muy limpio y una sola imagen grande. */
export function EditorialIntro({ eyebrow, title, paragraphs, image }: EditorialIntroProps) {
  return (
    <section className="px-(--spacing-gutter) py-section">
      <div className="grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Text variant="eyebrow">{eyebrow}</Text>
          <Text as="h2" variant="title" className="mt-6 max-w-xl">
            {title}
          </Text>
          <div className="mt-10 max-w-md space-y-6">
            {paragraphs.map((paragraph) => (
              <Text key={paragraph} variant="lead" className="text-content-muted">
                {paragraph}
              </Text>
            ))}
          </div>
        </div>
        {image && (
          <div className="md:col-span-6 md:col-start-7">
            <ResponsivePicture
              image={image.imageId}
              alt={image.alt}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="block aspect-[3/4] w-full overflow-hidden"
            />
          </div>
        )}
      </div>
    </section>
  )
}
