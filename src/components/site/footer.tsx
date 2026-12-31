import { Logo } from '@/components/site/logo'
import { Container } from '@/components/site/section'
import { Separator } from '@/components/ui/separator'
import { site } from '@/site.config'

const link = 'underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-foreground hover:decoration-foreground'

export function Footer() {
  return (
    <footer className="pb-12">
      <Container className="flex flex-col gap-8">
        <Separator />
        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-col items-start gap-3">
            <Logo href="#top" />
            <p className="max-w-sm text-sm text-muted-foreground">This site sets no cookies and loads nothing from other sites.</p>
            <ul className="flex flex-col">
              <li>
                <a href="privacy.html" className={`inline-flex h-11 items-center text-sm font-medium ${link}`}>
                  Privacy policy
                </a>
              </li>
              <li>
                <a href={site.sourceUrl} rel="noopener" className={`inline-flex h-11 items-center text-sm font-medium ${link}`}>
                  Source code and issue reports on GitHub
                </a>
              </li>
            </ul>
          </div>
          <div id="credits" className="flex flex-col gap-3">
            <h2 className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">Credits</h2>
            <p className="text-sm text-muted-foreground">
              Card catalogue: the CardAdvisor India dataset,{' '}
              <a href="https://cardadvisor.in/data" className={link} rel="noopener">
                cardadvisor.in/data
              </a>
              , licence{' '}
              <a href="https://creativecommons.org/licenses/by/4.0/" className={link} rel="noopener license">
                CC BY 4.0
              </a>
              . It is a separate project and not connected to this app.
            </p>
            <p className="text-sm text-muted-foreground">Typeface: Geist, SIL Open Font License.</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
