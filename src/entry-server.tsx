import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from '@/App'

/** Used at build time only: the home page is rendered to HTML so it reads without scripts. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
