import { useEffect } from 'react'
import { Features } from '@/components/site/features'
import { Footer } from '@/components/site/footer'
import { GetIt } from '@/components/site/get-it'
import { Header } from '@/components/site/header'
import { Hero } from '@/components/site/hero'
import { HowItWorks } from '@/components/site/how-it-works'
import { Privacy } from '@/components/site/privacy'
import { useReveals } from '@/components/site/reveal'
import { TooltipProvider } from '@/components/ui/tooltip'
import { followSystemTheme } from '@/lib/theme'

export default function App() {
  useReveals()
  useEffect(() => followSystemTheme(), [])

  return (
    <TooltipProvider delay={300}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Privacy />
        <Features />
        <GetIt />
      </main>
      <Footer />
    </TooltipProvider>
  )
}
