import { ThemeProvider } from '@/components/providers/theme-provider'
import { SmoothScroll } from '@/components/providers/smooth-scroll'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ScrollProgress } from '@/components/scroll-progress'
import { Cursor } from '@/components/cursor'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/sections/hero'
import { Marquee } from '@/components/sections/marquee'
import { Experience } from '@/components/sections/experience'
import { Projects } from '@/components/sections/projects'
import { Stack } from '@/components/sections/stack'
import { Awards } from '@/components/sections/awards'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { BackToTop, Footer } from '@/components/sections/footer'

export default function App() {
  return (
    <ThemeProvider>
      <TooltipProvider delayDuration={150}>
        <SmoothScroll>
          <ScrollProgress />
          <Cursor />
          <div className="noise" aria-hidden="true" />
          <a
            href="#experience"
            className="sr-only z-[100] rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            Skip to content
          </a>
          <Navbar />
          <main>
            <Hero />
            <Marquee />
            <Experience />
            <Projects />
            <Stack />
            <Awards />
            <About />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </SmoothScroll>
      </TooltipProvider>
    </ThemeProvider>
  )
}
