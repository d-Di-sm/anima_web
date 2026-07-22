import { Seo } from '../lib/seo'
import { LinkCTA } from '../components/primitives/LinkCTA'
import { Text } from '../components/primitives/Text'

export default function NotFound() {
  return (
    <>
      <Seo title="Página no encontrada" />
      <section className="flex min-h-svh flex-col items-start justify-center px-(--spacing-gutter)">
        <Text variant="eyebrow">404</Text>
        <Text as="h1" variant="title" className="mt-6 max-w-2xl">
          Este pasaje aún no existe.
        </Text>
        <div className="mt-10">
          <LinkCTA to="/">Volver al inicio</LinkCTA>
        </div>
      </section>
    </>
  )
}
