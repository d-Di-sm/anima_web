import { createContext, useContext, type PropsWithChildren } from 'react'
import type { ContentProvider } from '../../content/provider'

const ContentContext = createContext<ContentProvider | null>(null)

/**
 * Inyecta la implementación de ContentProvider. Hoy: datos locales tipados.
 * Fase 3: se sustituye por el provider de Sanity sin tocar ningún componente.
 */
export function ContentContextProvider({
  provider,
  children,
}: PropsWithChildren<{ provider: ContentProvider }>) {
  return <ContentContext.Provider value={provider}>{children}</ContentContext.Provider>
}

export function useContent(): ContentProvider {
  const context = useContext(ContentContext)
  if (!context) throw new Error('useContent debe usarse dentro de <ContentContextProvider>')
  return context
}
