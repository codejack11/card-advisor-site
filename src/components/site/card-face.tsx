import { cn } from 'cn'

type Tone = 'graphite' | 'burgundy' | 'blue' | 'silver'

const tones: Record<Tone, string> = {
  graphite: 'face-graphite',
  burgundy: 'face-burgundy',
  blue: 'face-blue',
  silver: 'face-silver',
}

/** A card face drawn the way the app draws one. Decoration only: it names no real card. */
export function CardFace({ tone, className, bare = false }: { tone: Tone; className?: string; bare?: boolean }) {
  return (
    <div className={cn('face', tones[tone], className)} aria-hidden="true">
      <div className="absolute inset-0 flex flex-col justify-between p-[8%]">
        {bare ? (
          <span />
        ) : (
          <div>
            <p className="text-[0.625rem] leading-4 font-medium tracking-[0.14em] uppercase opacity-80">Your bank</p>
            <p className="text-base font-semibold tracking-[-0.01em]">Everyday card</p>
          </div>
        )}
        <Chip />
      </div>
    </div>
  )
}

function Chip() {
  return (
    <svg viewBox="0 0 40 30" className="h-7 w-9 opacity-90" fill="none" stroke="currentColor" strokeWidth="1.75">
      <rect x="1" y="1" width="38" height="28" rx="6" />
      <path d="M14 1v28M26 1v28M1 15h13M26 15h13" />
    </svg>
  )
}
