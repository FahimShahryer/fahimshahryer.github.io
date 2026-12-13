import { useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowUpRightIcon, MenuIcon } from 'lucide-react'
import { nav, profile } from '@/data/content'
import { useActiveSection } from '@/hooks/use-active-section'
import { useLenisLock, useScrollTo } from '@/hooks/use-scroll-to'
import { LogoMark } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { cn } from '@/lib/utils'

const SECTION_IDS = ['home', ...nav.map((n) => n.id)] as const

export function Navbar() {
  const active = useActiveSection(SECTION_IDS)
  const scrollTo = useScrollTo()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useLenisLock(open)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > prev && y > 640 && !open)
  })

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    scrollTo(id)
  }

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -110 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 md:pt-4"
    >
      <nav
        aria-label="Primary"
        className={cn(
          'flex w-full max-w-5xl items-center justify-between gap-2 rounded-full py-1.5 pr-1.5 pl-1.5 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500',
          scrolled ? 'glass shadow-[0_8px_40px_-12px_rgb(0_0_0/0.35)]' : 'border border-transparent',
        )}
      >
        <a href="#home" onClick={go('top')} className="group flex items-center gap-2.5 rounded-full pr-3" aria-label="Fahim Shahryer — home">
          <LogoMark className="transition-transform duration-500 group-hover:rotate-[-8deg]" />
          <span className="hidden text-[15px] font-semibold tracking-tight sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-0.5 md:flex">
          {nav.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={go(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'relative isolate block rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-300',
                    isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-border bg-foreground/[0.06]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden h-9 rounded-full px-4 text-[13px] sm:inline-flex">
            <a href="#contact" onClick={go('contact')}>
              Let&apos;s talk <ArrowUpRightIcon />
            </a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="grid size-9 place-items-center rounded-full border border-border bg-background/40 text-foreground md:hidden"
              >
                <MenuIcon className="size-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85%] border-l bg-background/95 p-0 backdrop-blur-xl data-[side=right]:w-[85%] sm:max-w-sm" data-lenis-prevent>
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <SheetDescription className="sr-only">Jump to a section</SheetDescription>
              <div className="flex h-full flex-col px-6 pt-20 pb-8">
                <ul className="space-y-1">
                  <AnimatePresence>
                    {open &&
                      nav.map((item, i) => (
                        <motion.li
                          key={item.id}
                          initial={{ opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => {
                              e.preventDefault()
                              setOpen(false)
                              setTimeout(() => scrollTo(item.id), 320)
                            }}
                            className={cn(
                              'flex items-baseline gap-4 rounded-xl px-3 py-3 text-3xl font-semibold tracking-tight transition-colors',
                              active === item.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground',
                            )}
                          >
                            <span className="font-mono text-xs text-primary tabular-nums">0{i + 1}</span>
                            {item.label}
                          </a>
                        </motion.li>
                      ))}
                  </AnimatePresence>
                </ul>
                <div className="mt-auto space-y-4">
                  <Button asChild className="h-12 w-full rounded-full text-[15px]">
                    <a href={`mailto:${profile.email}`}>Email me</a>
                  </Button>
                  <div className="flex justify-center gap-3">
                    <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub" className="grid size-11 place-items-center rounded-full border text-muted-foreground hover:text-foreground">
                      <GithubIcon className="size-4" />
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border text-muted-foreground hover:text-foreground">
                      <LinkedinIcon className="size-4" />
                    </a>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  )
}
