import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from '@/App'
import './index.css'

declare global {
  interface Window {
    /** Set once the page is running, so the boot script knows not to undo the scroll reveals. */
    __ready?: boolean
  }
}

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The built page already holds the rendered HTML; in development the root is empty.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)

window.__ready = true
