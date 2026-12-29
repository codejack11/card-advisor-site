import { cn } from 'cn'
import { site } from '@/site.config'

/** The mark: two cards, the front one in the page's ink and the back one in the app's burgundy. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn('size-7', className)} aria-hidden="true">
      <rect x="7" y="5" width="20" height="14" rx="3.5" transform="rotate(-8 17 12)" fill="#8c2b4d" />
      <rect x="4" y="12" width="24" height="16" rx="4" className="fill-foreground" />
    </svg>
  )
}

export function Logo({ href, className }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      className={cn('inline-flex h-11 shrink-0 items-center gap-2 text-base font-semibold tracking-[-0.02em] whitespace-nowrap sm:gap-2.5', className)}
    >
      <LogoMark />
      {site.name}
    </a>
  )
}
