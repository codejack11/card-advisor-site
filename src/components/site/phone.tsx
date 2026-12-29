import { cn } from 'cn'
import type { Screen } from '@/lib/screens'

/** A phone frame around one of the app's screens. */
export function Phone({ screen, className, decorative = false }: { screen: Screen; className?: string; decorative?: boolean }) {
  const alt = decorative ? '' : screen.alt
  const shared = { width: 390, height: 844, loading: 'lazy', decoding: 'async', draggable: false } as const
  return (
    <div className={cn('phone', className)} aria-hidden={decorative || undefined}>
      <div className="phone-screen">
        {screen.dark ? (
          <>
            <img {...shared} src={screen.light} alt={alt} className="dark:hidden" />
            <img {...shared} src={screen.dark} alt={alt} className="hidden dark:block" />
          </>
        ) : (
          <img {...shared} src={screen.light} alt={alt} />
        )}
      </div>
    </div>
  )
}
