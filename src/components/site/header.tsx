import { useEffect, useState } from 'react'
import { GithubIcon } from '@/components/site/github-icon'
import { Logo } from '@/components/site/logo'
import { Container } from '@/components/site/section'
import { ThemeToggle } from '@/components/site/theme-toggle'
import { ButtonLink } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { site } from '@/site.config'

const links = [
  { href: '#how', label: 'How it works' },
  { href: '#privacy', label: 'Privacy' },
  { href: '#features', label: 'Features' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      data-scrolled={scrolled}
      className="fixed inset-x-0 top-0 z-40 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-300 data-[scrolled=true]:border-border data-[scrolled=true]:bg-background/80 data-[scrolled=true]:backdrop-blur-xl"
    >
      <Container className="flex h-16 items-center justify-between gap-2 sm:gap-4">
        <Logo href="#top" />
        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex h-11 items-center rounded-full px-4 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger
              render={
                <ButtonLink
                  variant="ghost"
                  size="icon-pill"
                  href={site.sourceUrl}
                  rel="noopener"
                  aria-label={`${site.name} on GitHub`}
                  className="hidden sm:inline-flex"
                />
              }
            >
              <GithubIcon />
            </TooltipTrigger>
            <TooltipContent side="bottom">Source on GitHub</TooltipContent>
          </Tooltip>
          <ThemeToggle />
          <ButtonLink size="pill" href="#get" className="px-4 sm:px-5">
            Get the app
          </ButtonLink>
        </div>
      </Container>
    </header>
  )
}
