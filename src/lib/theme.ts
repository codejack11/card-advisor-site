/**
 * Theme: follows the system setting until the visitor picks one. Picking the
 * theme the system already uses clears the choice, so the page goes back to
 * following the system instead of getting stuck.
 */
type Theme = 'light' | 'dark'

const KEY = 'theme'
const systemQuery = () => window.matchMedia('(prefers-color-scheme: dark)')
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function stored(): Theme | null {
  try {
    const value = localStorage.getItem(KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function apply(theme: Theme) {
  const root = document.documentElement
  if (root.classList.contains('dark') === (theme === 'dark')) return
  const run = () => root.classList.toggle('dark', theme === 'dark')
  if ('startViewTransition' in document && !reducedMotion()) document.startViewTransition(run)
  else run()
}

export function toggleTheme() {
  const next: Theme = document.documentElement.classList.contains('dark') ? 'light' : 'dark'
  const system: Theme = systemQuery().matches ? 'dark' : 'light'
  try {
    if (next === system) localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, next)
  } catch {
    // Private mode: the choice lasts for this page only.
  }
  apply(next)
}

/** Keeps the page in step with the system setting while no choice is stored. */
export function followSystemTheme() {
  const query = systemQuery()
  const onChange = () => {
    if (!stored()) apply(query.matches ? 'dark' : 'light')
  }
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}
