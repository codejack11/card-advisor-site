import { MoonIcon, SunIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { toggleTheme } from '@/lib/theme'

/** Both icons are always in the page and the theme class picks one, so the server and the browser agree. */
export function ThemeToggle() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="ghost" size="icon-pill" aria-label="Switch between light and dark theme" onClick={toggleTheme} />}
      >
        <MoonIcon className="dark:hidden" />
        <SunIcon className="hidden dark:block" />
      </TooltipTrigger>
      <TooltipContent side="bottom">Switch theme</TooltipContent>
    </Tooltip>
  )
}
