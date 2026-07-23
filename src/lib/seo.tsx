import type { SiteSettings, VisitInfo } from '../content/types'
import { fallbackSrc, getImage } from './images'

const SITE_NAME = 'Ánima Village'

/**
 * Dominio oficial según About.pdf y MT — SUJETO A CONFIRMACIÓN como dominio
 * final del nuevo sitio. Centralizado: un solo cambio si se define otro.
 */
export const SITE_URL = 'https://animavillage.com'

interface SeoProps {
  title?: string
  description?: string
  /** Ruta actual ("/", "/retail"…) para el canonical. */
  path?: string
  /** Id de imagen del manifiesto para og:image. */
  imageId?: string
  /** Objeto Schema.org serializado como JSON-LD. */
  jsonLd?: object
}

/**
 * Metadatos por página. React 19 eleva <title>/<meta>/<link> al <head> desde
 * cualquier punto del árbol — sin dependencias externas.
 */
export function Seo({ title, description, path, imageId, jsonLd }: SeoProps) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : SITE_NAME
  const image = getImage(imageId)
  const imageUrl = image ? `${SITE_URL}${fallbackSrc(image)}` : undefined
  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {path !== undefined && <link rel="canonical" href={`${SITE_URL}${path === '/' ? '' : path}`} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {imageUrl && <meta property="og:image" content={imageUrl} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      {path !== undefined && <meta property="og:url" content={`${SITE_URL}${path === '/' ? '' : path}`} />}
      <meta name="twitter:card" content={imageUrl ? 'summary_large_image' : 'summary'} />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      {imageUrl && <meta name="twitter:image" content={imageUrl} />}
      {jsonLd && (
        // JSON-LD serializado localmente desde la capa de contenido, sin input externo.
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}
    </>
  )
}

/**
 * Schema.org del destino — SOLO datos confirmados de la capa de contenido
 * (About.pdf + MT; ver CONTENT-SOURCE-MATRIX.md). Sin teléfono, email ni
 * dirección con km: pendientes de confirmación.
 */
export function buildDestinationJsonLd(settings: SiteSettings, visitInfo: VisitInfo): object {
  const retailHours = visitInfo.hours.find((h) => h.label === 'Retail' && h.meta.status === 'confirmed')
  return {
    '@context': 'https://schema.org',
    '@type': 'ShoppingCenter',
    name: settings.siteName,
    description: settings.heroTagline,
    url: SITE_URL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Cabo del Sol, Los Cabos',
      addressRegion: 'Baja California Sur',
      addressCountry: 'MX',
    },
    ...(retailHours ? { openingHours: 'Mo-Su 11:00-21:00' } : {}),
    sameAs: settings.social.instagram ? [settings.social.instagram] : [],
  }
}
