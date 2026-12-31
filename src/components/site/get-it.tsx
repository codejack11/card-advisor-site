import { DownloadIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Reveal } from '@/components/site/reveal'
import { Section } from '@/components/site/section'
import { ButtonLink } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { site } from '@/site.config'

const facts = [
  { label: 'Needs', value: site.minAndroid },
  { label: 'Size', value: `About ${site.apkSize}` },
  { label: 'Play Store', value: 'Not listed' },
]

const steps: { title: string; body: ReactNode }[] = [
  {
    title: 'Put the file on the phone',
    body: (
      <>
        Download <Mono>{site.apkFileName}</Mono> on the phone, or copy it there from a computer, and tap it in Files.
      </>
    ),
  },
  {
    title: 'Allow the install',
    body: 'Android asks to allow installs from that app. Allow it once. If Play Protect warns about an unknown developer, that is because the app is not on the Play Store.',
  },
  {
    title: 'On Android 15 and newer, allow restricted settings',
    body: (
      <>
        Before giving message access, open the phone’s Settings, Apps, {site.name}, tap the three dots at the top right, and
        choose <strong className="font-semibold text-foreground">Allow restricted settings</strong>. Without this, SMS stays greyed
        out for apps installed from a file. The three dots may appear only after the app has been refused once.
      </>
    ),
  },
  {
    title: 'Give message access',
    body: 'Open the app, tap Get started, then Allow message access. Android’s question says “send and view”; the app has no permission to send.',
  },
  {
    title: 'Check your cards',
    body: 'Check the cards it found, then name each one and add its limit.',
  },
]

export function GetIt() {
  return (
    <Section
      id="get"
      label="Get the app"
      title="How to get it"
      lead={`${site.name} is not on the Play Store. It installs from a file, which takes a few more taps.`}
    >
      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:sticky lg:top-24 lg:col-span-2 lg:self-start">
          <Card>
            <CardHeader>
              <CardTitle role="heading" aria-level={3}>
                The app
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <dl className="flex flex-col">
                {facts.map((fact, index) => (
                  <div key={fact.label}>
                    {index > 0 ? <Separator /> : null}
                    <div className="flex items-baseline justify-between gap-6 py-3">
                      <dt className="text-sm text-muted-foreground">{fact.label}</dt>
                      <dd className="text-right text-base font-medium">{fact.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="flex flex-col gap-4">
                <ButtonLink size="pill-lg" className="w-full" href={site.downloadUrl}>
                  <DownloadIcon data-icon="inline-start" />
                  Download for Android
                </ButtonLink>
                <p className="text-sm text-muted-foreground">
                  The file is {site.apkFileName}, always the newest version, from the app’s releases on GitHub. Already have{' '}
                  {site.formerName}? {site.name} installs over it and keeps your data.
                </p>
                <a
                  href={site.sourceUrl}
                  rel="noopener"
                  className="inline-flex h-11 items-center self-start text-sm font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                >
                  Source code and issue reports on GitHub
                </a>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal delay={80} className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle role="heading" aria-level={3}>
                Installing from a file
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="flex flex-col">
                {steps.map((step, index) => (
                  <li key={step.title}>
                    {index > 0 ? <Separator /> : null}
                    <div className="flex gap-4 py-4">
                      <span aria-hidden="true" className="tabular w-5 shrink-0 text-base font-semibold text-muted-foreground">
                        {index + 1}
                      </span>
                      <div className="flex flex-col gap-1">
                        <p className="text-base font-semibold">{step.title}</p>
                        <p className="text-base text-muted-foreground">{step.body}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}

function Mono({ children }: { children: ReactNode }) {
  return <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-sm text-foreground">{children}</code>
}
