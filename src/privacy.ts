import './index.css'
import { followSystemTheme, toggleTheme } from '@/lib/theme'

// The privacy policy is plain HTML. This only wires up its theme button.
document.querySelector('[data-theme-toggle]')?.addEventListener('click', toggleTheme)
followSystemTheme()
window.__ready = true
