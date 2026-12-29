import { cn } from 'cn'
import { useEffect, useRef, useState } from 'react'
import { Phone } from '@/components/site/phone'
import { Reveal } from '@/components/site/reveal'
import { Section } from '@/components/site/section'
import { screens } from '@/lib/screens'

const steps = [
  {
    title: 'It reads your bank messages',
    body: 'Your cards, purchases, refunds and bills are picked out of your bank SMS, on the phone. Only bank senders are read. Personal chats and OTPs are skipped.',
    screen: screens.readMessages,
  },
  {
    title: 'It builds your wallet',
    body: 'The cards it finds become your wallet. You confirm them and add what a message cannot tell, such as a card’s name and limit.',
    screen: screens.cardsFound,
  },
  {
    title: 'It names the best card',
    body: 'Type where you are paying and how much. It compares what each card would earn, after caps, exclusions and limits, and names a backup.',
    screen: screens.ask,
  },
]

/**
 * On a wide screen the phone stays put while the three steps scroll past, and
 * its screen changes with the step in the middle of the window. On a narrow
 * screen each step carries its own phone. Nothing takes over the scroll.
 */
export function HowItWorks() {
  const [active, setActive] = useState(0)
  const items = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    items.current.forEach((item) => item && observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <Section
      id="how"
      label="How it works"
      title="Three steps, and you type almost nothing"
      lead="Bank messages already say which cards you have and what you bought with them. The app reads them so you do not have to enter it all."
      className="lg:pb-8"
    >
      <div className="mt-12 grid gap-8 lg:mt-0 lg:grid-cols-2 lg:gap-16">
        <ol className="flex flex-col gap-16 lg:gap-0">
          {steps.map((step, index) => (
            <li
              key={step.title}
              ref={(element) => {
                items.current[index] = element
              }}
              data-index={index}
              data-active={active === index}
              className="group/step flex flex-col gap-8 lg:min-h-[70vh] lg:justify-center"
            >
              <Reveal className="flex gap-5">
                <span
                  aria-hidden="true"
                  className="tabular flex size-11 shrink-0 items-center justify-center rounded-full bg-card text-base font-semibold shadow-rest transition-[background-color,color] duration-500 lg:group-data-[active=true]/step:bg-primary lg:group-data-[active=true]/step:text-primary-foreground"
                >
                  {index + 1}
                </span>
                <div className="flex flex-col gap-2 pt-2">
                  <h3 className="text-2xl font-semibold tracking-[-0.025em]">{step.title}</h3>
                  <p className="max-w-md text-base text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
              <Reveal className="flex justify-center lg:hidden">
                <Phone screen={step.screen} className="w-64 [--phone-shadow:var(--elevation-raised)] sm:w-72" />
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-[15vh] flex h-[70vh] items-center justify-center">
            <div className="relative aspect-[410/864] h-full max-h-[40rem]">
              {steps.map((step, index) => (
                <div
                  key={step.title}
                  aria-hidden={active !== index}
                  className={cn(
                    'absolute inset-0 transition-[opacity,transform] duration-700 ease-out-soft',
                    active === index ? 'opacity-100' : 'pointer-events-none scale-[0.97] opacity-0',
                    active > index && '-translate-y-6',
                    active < index && 'translate-y-6',
                  )}
                >
                  <Phone screen={step.screen} className="h-full" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
