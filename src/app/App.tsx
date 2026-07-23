import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { BrowserRouter } from 'react-router'
import { localContentProvider } from '../content/local'
import { ContentContextProvider } from './providers/ContentContext'
import { SmoothScrollProvider } from './providers/SmoothScrollProvider'
import { ThemeProvider } from './providers/ThemeProvider'
import { AppRoutes } from './routes'

// El contenido local es estático: cache infinita. Al conectar Sanity (Fase 3)
// se ajustan staleTime/gcTime sin tocar ningún componente.
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: Infinity, retry: 1 } },
})

export function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <ContentContextProvider provider={localContentProvider}>
          {/* LazyMotion strict + m.*: solo carga el subconjunto domAnimation.
              MotionConfig reducedMotion="user" cubre el lado Framer de a11y. */}
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              <BrowserRouter>
                <SmoothScrollProvider>
                  <AppRoutes />
                </SmoothScrollProvider>
              </BrowserRouter>
            </MotionConfig>
          </LazyMotion>
        </ContentContextProvider>
      </QueryClientProvider>
    </ThemeProvider>
  )
}
