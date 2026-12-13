import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRightIcon, CheckIcon, ClockIcon, CopyIcon, MapPinIcon, PhoneIcon } from 'lucide-react'
import { profile } from '@/data/content'
import { Accent } from '@/components/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { Magnetic } from '@/components/motion/magnetic'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

function useLocalTime(timeZone: string) {
  const fmt = () => new Intl.DateTimeFormat('en-US', { timeZone, hour: '2-digit', minute: '2-digit', hour12: true }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 20_000)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone])
  return time
}

export function Contact() {
  const [copied, setCopied] = useState(false)
  const time = useLocalTime(profile.timeZone)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const methods = [
    { icon: PhoneIcon, label: profile.phone, href: profile.phoneHref },
    { icon: MapPinIcon, label: profile.location },
    { icon: ClockIcon, label: `${time} local` },
    { icon: GithubIcon, label: 'GitHub', href: profile.github, external: true },
    { icon: LinkedinIcon, label: 'LinkedIn', href: profile.linkedin, external: true },
  ]

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="container">
        <Reveal>
          <div className="border-gradient relative isolate overflow-hidden rounded-[2rem] border bg-surface/40 px-6 py-16 text-center md:px-16 md:py-24">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-grid mask-radial opacity-70" />
              <div className="absolute -top-40 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-brand/20 blur-[120px]" />
              <div className="absolute -bottom-48 left-[15%] size-[380px] rounded-full bg-brand-3/15 blur-[120px]" />
            </div>

            <div className="mb-6 flex items-center justify-center gap-3 font-mono text-xs tracking-[0.18em] text-primary uppercase">
              <span>06</span>
              <span className="h-px w-8 bg-gradient-to-r from-primary to-transparent" />
              <span className="text-muted-foreground">Contact</span>
            </div>

            <h2 className="mx-auto max-w-3xl text-5xl font-semibold tracking-tight text-balance md:text-7xl">
              Let&apos;s build something <Accent>together.</Accent>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-base text-pretty text-muted-foreground md:text-lg">
              Open to AI/ML engineering roles, MLOps work, and collaborative builds. The fastest way to reach me:
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Magnetic strength={0.2}>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex h-14 items-center gap-3 rounded-full bg-primary px-7 text-base font-medium text-primary-foreground shadow-[0_12px_50px_-12px_var(--brand)] transition-transform active:scale-[0.98] md:h-16 md:px-9 md:text-lg"
                >
                  {profile.email}
                  <ArrowRightIcon className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Tooltip open={copied ? true : undefined}>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={copy}
                    aria-label="Copy email address"
                    className="glass grid size-14 place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground md:size-16"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? 'check' : 'copy'}
                        initial={{ scale: 0.4, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.4, opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                      >
                        {copied ? <CheckIcon className="size-5 text-primary" /> : <CopyIcon className="size-5" />}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                </TooltipTrigger>
                <TooltipContent>{copied ? 'Copied!' : 'Copy email'}</TooltipContent>
              </Tooltip>
            </div>

            <ul className="mt-12 flex flex-wrap items-center justify-center gap-2">
              {methods.map(({ icon: Icon, label, href, external }) => {
                const cls =
                  'inline-flex items-center gap-2 rounded-full border bg-background/50 px-4 py-2 text-[13px] text-muted-foreground backdrop-blur-sm transition-colors'
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})} className={`${cls} hover:border-primary/40 hover:text-foreground`}>
                        <Icon className="size-3.5" /> {label}
                      </a>
                    ) : (
                      <span className={cls}>
                        <Icon className="size-3.5" /> {label}
                      </span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
