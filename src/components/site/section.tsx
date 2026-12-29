import { cn } from 'cn'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/site/reveal'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-6xl px-6 sm:px-8', className)}>{children}</div>
}

/** A page section with the same heading pattern everywhere: small label, heading, one line of text. */
export function Section({
  id,
  label,
  title,
  lead,
  className,
  children,
}: {
  id: string
  label: string
  title: string
  lead?: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('py-16 sm:py-24 lg:py-32', className)}>
      <Container>
        <Reveal className="flex max-w-2xl flex-col gap-4">
          <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">{label}</p>
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            {title}
          </h2>
          {lead ? <p className="text-base text-muted-foreground sm:text-lg">{lead}</p> : null}
        </Reveal>
        {children}
      </Container>
    </section>
  )
}
