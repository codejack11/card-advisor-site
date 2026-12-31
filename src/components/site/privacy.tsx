import { ArrowRightIcon, ArrowUpRightIcon, EyeIcon, LockIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/site/reveal'
import { Section } from '@/components/site/section'
import { Badge } from '@/components/ui/badge'
import { ButtonLink } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

const neverKept = ['Full card number', 'Expiry date', 'CVV', 'PIN', 'OTP']

const leaves = [
  {
    title: 'Live offers and shop tips',
    body: 'The shop’s name is sent to a web search to look for current offers.',
  },
  {
    title: 'The assistant',
    body: 'Your question, card names, card terms and totals are sent to Anthropic, using your own API key. Message text and card digits are not sent.',
  },
  {
    title: 'Catalogue updates',
    body: 'The app downloads a list of public card terms. Nothing about you is sent.',
  },
  {
    title: 'A statement report',
    body: 'Only when you tap Send report, for a statement the app could not read. You see the whole report first. Every digit in it is replaced by 0 and every word by x’s, apart from standard statement labels, and the statement itself is never sent.',
  },
]

export function Privacy() {
  return (
    <Section
      id="privacy"
      label="Privacy"
      title="What it reads stays on the phone"
      lead="There is no account, and nothing you have is kept on a server. Four things can leave the phone: three are settings, and one is a button you tap."
    >
      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <Reveal>
            <Card className="h-full">
              <CardHeader>
                <IconDisc>
                  <EyeIcon />
                </IconDisc>
                <CardTitle role="heading" aria-level={3} className="pt-4">
                  What it reads
                </CardTitle>
                <CardDescription>
                  Bank SMS, on the phone. And Gmail, only if you connect it: access is read-only, it opens only card statement
                  emails from banks, and it keeps the figures, not the email.
                </CardDescription>
              </CardHeader>
            </Card>
          </Reveal>
          <Reveal delay={80}>
            <Card className="h-full">
              <CardHeader>
                <IconDisc>
                  <LockIcon />
                </IconDisc>
                <CardTitle role="heading" aria-level={3} className="pt-4">
                  What it never keeps
                </CardTitle>
                <CardDescription>A card is known by its bank and last four digits.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="flex flex-wrap gap-2">
                  {neverKept.map((item) => (
                    <li key={item}>
                      <Badge variant="secondary" className="h-8 px-3 text-sm">
                        <span className="sr-only">Never kept: </span>
                        <span className="line-through decoration-muted-foreground/70">{item}</span>
                      </Badge>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={160} className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <IconDisc>
                <ArrowUpRightIcon />
              </IconDisc>
              <CardTitle role="heading" aria-level={3} className="pt-4">
                What can leave the phone
              </CardTitle>
              <CardDescription>Four things, and nothing else.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col">
              <ol className="flex flex-col">
                {leaves.map((item, index) => (
                  <li key={item.title}>
                    {index > 0 ? <Separator /> : null}
                    <div className="flex gap-4 py-5">
                      <span aria-hidden="true" className="tabular w-5 shrink-0 text-base font-semibold text-muted-foreground">
                        {index + 1}
                      </span>
                      <div className="flex flex-col gap-1">
                        <p className="text-base font-semibold">{item.title}</p>
                        <p className="text-base text-muted-foreground">{item.body}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-auto pt-4">
                <ButtonLink variant="outline" size="pill" href="privacy.html">
                  Read the privacy policy
                  <ArrowRightIcon data-icon="inline-end" />
                </ButtonLink>
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}

function IconDisc({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-muted [&_svg]:size-5">
      {children}
    </span>
  )
}
