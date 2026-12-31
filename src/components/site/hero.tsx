import { ArrowDownIcon, CheckIcon, ShieldIcon, SmartphoneIcon } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { CardFace } from '@/components/site/card-face'
import { Phone } from '@/components/site/phone'
import { Container } from '@/components/site/section'
import { ButtonLink } from '@/components/ui/button'
import { screens } from '@/lib/screens'
import { site } from '@/site.config'

const facts = [
  { icon: ShieldIcon, text: 'No account, and nothing of yours kept on a server' },
  { icon: CheckIcon, text: 'Messages are read on the phone' },
  { icon: SmartphoneIcon, text: site.minAndroid },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-x-clip pt-24 pb-16 sm:pt-36 lg:pt-44 lg:pb-24">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <div className="flex flex-col items-start gap-5 sm:gap-6">
          <p className="motion-safe:animate-rise text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            An Android app for India
          </p>
          <h1
            id="hero-title"
            className="motion-safe:animate-rise max-w-xl text-4xl font-semibold tracking-[-0.035em] [animation-delay:80ms] sm:text-5xl"
          >
            {site.tagline}
          </h1>
          <p className="motion-safe:animate-rise max-w-lg text-lg text-muted-foreground [animation-delay:160ms]">
            {site.name} reads your bank messages on the phone, builds your wallet from them, and names the best card for each
            purchase.
          </p>
          <div className="motion-safe:animate-rise flex flex-wrap items-center gap-3 pt-2 [animation-delay:240ms]">
            <ButtonLink size="pill-lg" href="#get">
              Get the app
            </ButtonLink>
            <ButtonLink size="pill-lg" variant="outline" href="#how">
              How it works
              <ArrowDownIcon data-icon="inline-end" />
            </ButtonLink>
          </div>
          <ul className="motion-safe:animate-rise flex flex-col gap-3 pt-6 text-sm text-muted-foreground [animation-delay:320ms]">
            {facts.map((fact) => (
              <li key={fact.text} className="flex items-center gap-2">
                <fact.icon className="size-4 shrink-0 text-foreground" aria-hidden="true" />
                {fact.text}
              </li>
            ))}
          </ul>
        </div>
        <HeroStage />
      </Container>
    </section>
  )
}

/**
 * The phone with three card faces fanned out behind it. On a device with a
 * mouse the layers drift a little with the pointer; the drift is switched off
 * with reduced motion and never runs on touch.
 */
function HeroStage() {
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = stage.current
    if (!element) return
    const allowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!allowed.matches) return
    let frame = 0
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const x = (event.clientX / window.innerWidth - 0.5) * 2
        const y = (event.clientY / window.innerHeight - 0.5) * 2
        element.style.setProperty('--px', x.toFixed(3))
        element.style.setProperty('--py', y.toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  const drift = (depth: number) => ({
    transform: `translate3d(calc(var(--px, 0) * ${depth}px), calc(var(--py, 0) * ${depth}px), 0)`,
  })

  return (
    <div ref={stage} className="relative mx-auto flex w-full max-w-md justify-center lg:max-w-none">
      <figure className="relative">
        <div className="absolute top-[9%] right-[52%] w-[82%] transition-transform duration-500 ease-out" style={drift(-18)}>
          <div className="motion-safe:animate-settle [animation-delay:420ms]">
            <CardFace tone="burgundy" className="-rotate-[14deg]" bare />
          </div>
        </div>
        <div className="absolute top-[38%] left-[50%] w-[82%] transition-transform duration-500 ease-out" style={drift(-28)}>
          <div className="motion-safe:animate-settle [animation-delay:520ms]">
            <CardFace tone="blue" className="rotate-[11deg]" bare />
          </div>
        </div>
        <div className="absolute right-[44%] bottom-[7%] w-[76%] transition-transform duration-500 ease-out" style={drift(-12)}>
          <div className="motion-safe:animate-settle [animation-delay:620ms]">
            <CardFace tone="silver" className="-rotate-[7deg]" bare />
          </div>
        </div>
        <div className="relative transition-transform duration-500 ease-out" style={drift(6)}>
          <Phone screen={screens.wallet} className="motion-safe:animate-settle w-64 [animation-delay:200ms] sm:w-72 lg:w-[19rem]" />
        </div>
        <figcaption className="sr-only">The app’s Wallet screen, shown with sample data.</figcaption>
      </figure>
    </div>
  )
}
