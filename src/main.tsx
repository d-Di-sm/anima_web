import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/cardo/latin-400.css'
import '@fontsource/cardo/latin-400-italic.css'
import '@fontsource/cardo/latin-700.css'
import '@fontsource-variable/inter'
import './styles/tailwind.css'
import { App } from './app/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
