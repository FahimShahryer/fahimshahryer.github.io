import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowUpIcon, MailIcon } from 'lucide-react'
import { profile } from '@/data/content'
import { LogoMark } from '@/components/logo'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { useScrollTo } from '@/hooks/use-scroll-to'

export function Footer() {
  const scrollTo = useScrollTo()
  const links = [
    { label: 'GitHub', href: profile.github, icon: GithubIcon, external: true },
    { label: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon, external: true },
    { label: 'Email', href: `mailto:${profile.email}`, icon: MailIcon },
  ]

  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
        <div className="flex items-center gap-3">
          <LogoMark className="size-8 text-[11px]" />
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">© {new Date().getFullYear()} {profile.name}</span> · Built with care in Dhaka
          </p>
        </div>
        <div className="flex items-center gap-2">
          {links.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: '_blank', rel: 'noopener' } : {})}
              className="grid size-9 place-items-center rounded-full border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Icon className="size-4" />
            </a>
          ))}
          <button
            type="button"
            onClick={() => scrollTo('top')}
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-[13px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            Back to top <ArrowUpIcon className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}

export function BackToTop() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  const scrollTo = useScrollTo()
  useMotionValueEvent(scrollY, 'change', (y) => {
    const nearBottom = y > document.documentElement.scrollHeight - window.innerHeight - 240
    setShow(y > 900 && !nearBottom)
  })

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={() => scrollTo('top')}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="glass fixed right-5 bottom-5 z-40 grid size-11 place-items-center rounded-full text-foreground shadow-lg shadow-black/20 transition-colors hover:text-primary"
        >
          <ArrowUpIcon className="size-4" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
