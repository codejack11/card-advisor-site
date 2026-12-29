import { cn } from 'cn'
import { BotIcon, FileDownIcon, FingerprintIcon, TagIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { CardFace } from '@/components/site/card-face'
import { Phone } from '@/components/site/phone'
import { Reveal } from '@/components/site/reveal'
import { Section } from '@/components/site/section'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { screens, type Screen } from '@/lib/screens'
import { site } from '@/site.config'

const extras = [
  { icon: TagIcon, title: 'Live offers and shop tips', body: 'A card tip when you open a shop’s app.' },
  { icon: FingerprintIcon, title: 'App lock', body: 'Fingerprint, face or the phone’s PIN.' },
  { icon: FileDownIcon, title: 'Daily backup', body: 'A file that you keep.' },
  { icon: BotIcon, title: 'An assistant', body: 'It uses your own Claude API key.' },
]

export function Features() {
  return (
    <Section
      id="features"
      label="Features"
      title="What it keeps track of"
      lead="Rewards, bills and offers, each worked out from your own cards."
    >
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        <Feature
          className="md:col-span-2 lg:col-span-4"
          title="Rewards"
          body="Points and what they are worth in rupees, goals such as a fee waiver or a spend voucher, and points about to expire."
        >
          <Peek>
            <PeekPhone screen={screens.card} className="@lg:-translate-x-[108%]" />
            <PeekPhone screen={screens.goals} className="hidden translate-x-[8%] @lg:block" />
          </Peek>
        </Feature>

        <Feature className="lg:col-span-2" delay={80} title="Bills" body="Statement totals and due dates, with optional reminders.">
          <Peek>
            <PeekPhone screen={screens.bills} />
          </Peek>
        </Feature>

        <Feature
          className="lg:col-span-2"
          tag="Optional"
          title="Offers and shop tips"
          body="Saved offers are listed under each card. A shop tip names every card with an offer there."
        >
          <Peek>
            <PeekPhone screen={screens.offers} />
            <img
              src={screens.tip.light}
              alt={screens.tip.alt}
              width={390}
              height={320}
              loading="lazy"
              decoding="async"
              className="absolute bottom-6 left-1/2 w-[17rem] max-w-[88%] -translate-x-1/2 rounded-3xl shadow-float transition-transform duration-500 ease-out-soft group-hover/feature:-translate-y-2"
            />
          </Peek>
        </Feature>

        <Feature
          className="lg:col-span-2"
          delay={80}
          tag="Optional"
          title="Statements by email"
          body="If you connect Gmail, it opens card statement emails from banks, on the phone, to fill in what a message did not carry."
        >
          <Peek>
            <PeekPhone screen={screens.statements} />
          </Peek>
        </Feature>

        <Feature
          className="lg:col-span-2"
          delay={160}
          title={`Knows ${site.cardsInCatalogue} cards`}
          body="“Add card” searches a bundled catalogue of public card terms, offline. A card that is not listed can be added by hand."
        >
          <div className="relative flex h-80 items-end justify-center overflow-hidden px-8" aria-hidden="true">
            <div className="relative w-full max-w-64 translate-y-[18%] transition-transform duration-500 ease-out-soft group-hover/feature:translate-y-[12%]">
              <CardFace tone="graphite" className="absolute inset-x-0 -top-[56%] scale-[0.84]" />
              <CardFace tone="burgundy" className="absolute inset-x-0 -top-[38%] scale-[0.9]" />
              <CardFace tone="blue" className="absolute inset-x-0 -top-[19%] scale-[0.95]" />
              <CardFace tone="silver" className="relative" />
            </div>
          </div>
        </Feature>
      </div>

      <Reveal className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle role="heading" aria-level={3}>
              Extras, all off until you turn them on
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {extras.map((extra) => (
                <li key={extra.title} className="flex gap-4">
                  <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted">
                    <extra.icon className="size-5" />
                  </span>
                  <div className="flex flex-col">
                    <p className="text-base font-semibold">{extra.title}</p>
                    <p className="text-sm text-muted-foreground">{extra.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </Reveal>

      <p className="mt-8 text-sm text-muted-foreground">
        The cards and amounts in these pictures are sample data. The app ships with no cards of its own.
      </p>
    </Section>
  )
}

function Feature({
  title,
  body,
  tag,
  delay,
  className,
  children,
}: {
  title: string
  body: string
  tag?: string
  delay?: number
  className?: string
  children: ReactNode
}) {
  return (
    <Reveal delay={delay} className={className}>
      <Card className="group/feature h-full gap-0 pb-0 transition-shadow duration-500 hover:shadow-raised">
        <CardHeader>
          {tag ? (
            <Badge variant="secondary" className="mb-2">
              {tag}
            </Badge>
          ) : null}
          <CardTitle role="heading" aria-level={3}>
            {title}
          </CardTitle>
          <CardDescription className="max-w-md">{body}</CardDescription>
        </CardHeader>
        <CardContent className="mt-auto px-0 pt-8">{children}</CardContent>
      </Card>
    </Reveal>
  )
}

/** The window at the bottom of a feature card that a phone rises into. A second phone shows only when it is wide enough. */
function Peek({ children }: { children: ReactNode }) {
  return <div className="@container relative h-80 overflow-hidden">{children}</div>
}

function PeekPhone({ screen, className }: { screen: Screen; className?: string }) {
  return (
    <div className={cn('absolute top-2 left-1/2 w-60 -translate-x-1/2', className)}>
      <Phone
        screen={screen}
        className="[--phone-shadow:var(--elevation-raised)] transition-transform duration-500 ease-out-soft group-hover/feature:-translate-y-2"
      />
    </div>
  )
}
