const SITE_NAME = 'Ánima Los Cabos'

interface SeoProps {
  title?: string
  description?: string
  image?: string
}

/**
 * Metadatos por página. React 19 eleva <title> y <meta> al <head> desde
 * cualquier punto del árbol — sin dependencias externas.
 */
export function Seo({ title, description, image }: SeoProps) {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : SITE_NAME
  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      {image && <meta property="og:image" content={image} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
    </>
  )
}
