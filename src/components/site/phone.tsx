import { cn } from 'cn'
import type { Screen } from '@/lib/screens'

const shared = { width: 390, height: 844, loading: 'lazy', decoding: 'async', draggable: false } as const

function ScreenImage({ screen, alt }: { screen: Screen; alt: string }) {
  return screen.dark ? (
    <>
      <img {...shared} src={screen.light} alt={alt} className="dark:hidden" />
      <img {...shared} src={screen.dark} alt={alt} className="hidden dark:block" />
    </>
  ) : (
    <img {...shared} src={screen.light} alt={alt} />
  )
}

/** A phone frame around one of the app's screens. */
export function Phone({ screen, className, decorative = false }: { screen: Screen; className?: string; decorative?: boolean }) {
  return (
    <div className={cn('phone', className)} aria-hidden={decorative || undefined}>
      <div className="phone-body">
        <div className="phone-screen">
          <ScreenImage screen={screen} alt={decorative ? '' : screen.alt} />
        </div>
      </div>
    </div>
  )
}

/**
 * One phone whose screen changes. The frame never moves: each screen fades in
 * over the one before it, which stays solid underneath, so nothing shows
 * through half way.
 */
export function PhoneReel({ screens, active, className }: { screens: Screen[]; active: number; className?: string }) {
  return (
    <div className={cn('phone', className)}>
      <div className="phone-body">
        <div className="phone-screen">
          {screens.map((screen, index) => (
            <div
              key={screen.light}
              aria-hidden={index !== active}
              className={cn('phone-layer', index <= active ? 'opacity-100' : 'opacity-0')}
            >
              <ScreenImage screen={screen} alt={screen.alt} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
