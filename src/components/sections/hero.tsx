import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRightIcon, DownloadIcon, MailIcon, PhoneIcon, SparklesIcon, ZapIcon } from 'lucide-react'
import { profile, stats } from '@/data/content'
import { NeuralGlobe } from '@/components/neural-globe'
import { Magnetic } from '@/components/motion/magnetic'
import { TiltCard } from '@/components/motion/tilt-card'
import { Counter } from '@/components/motion/counter'
import { GithubIcon, LinkedinIcon } from '@/components/icons'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { useScrollTo } from '@/hooks/use-scroll-to'

const EASE = [0.16, 1, 0.3, 1] as const

const socials = [
  { label: 'GitHub', href: profile.github, icon: GithubIcon, external: true },
  { label: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon, external: true },
  { label: profile.email, href: `mailto:${profile.email}`, icon: MailIcon },
  { label: profile.phone, href: profile.phoneHref, icon: PhoneIcon },
]

function AnimatedWord({ word, delay, className }: { word: string; delay: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
      <motion.span
        className={`inline-block ${className ?? ''}`}
        initial={reduce ? { opacity: 0 } : { y: '110%', rotate: 4 }}
        animate={reduce ? { opacity: 1 } : { y: '0%', rotate: 0 }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      >
        {word}
      </motion.span>
    </span>
  )
}

function FadeUp({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20, filter: 'blur(6px)' }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const scrollTo = useScrollTo()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const k = reduce ? 0 : 1
  const yText = useTransform(scrollYProgress, [0, 1], [0, -140 * k])
  const yVisual = useTransform(scrollYProgress, [0, 1], [0, 90 * k])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const yBlobA = useTransform(scrollYProgress, [0, 1], [0, 220 * k])
  const yBlobB = useTransform(scrollYProgress, [0, 1], [0, -160 * k])

  return (
    <section id="home" ref={ref} className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 lg:min-h-svh lg:pb-20">
      {/* ---------- Background layers ---------- */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial opacity-80" />
        <motion.div style={{ y: yBlobA }} className="absolute -top-48 -left-40 size-[620px] rounded-full bg-brand/20 blur-[130px] dark:bg-brand/15" />
        <motion.div style={{ y: yBlobB }} className="absolute top-1/4 -right-48 size-[560px] rounded-full bg-brand-3/15 blur-[140px] dark:bg-brand-3/20" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-6">
          {/* ---------- Copy ---------- */}
          <motion.div style={{ y: yText, opacity: fade }} className="relative z-10 lg:col-span-7">
            {profile.available && (
              <FadeUp delay={0.1}>
                <span className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2 text-[13px] font-medium text-muted-foreground">
                  <span className="relative flex size-5 items-center justify-center rounded-full bg-primary/15">
                    <span className="absolute inline-flex size-2 animate-ping rounded-full bg-primary opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-primary" />
                  </span>
                  Available for new opportunities
                </span>
              </FadeUp>
            )}

            <h1 className="mt-7 text-[clamp(3.4rem,10vw,7.25rem)] leading-[0.92] font-semibold tracking-[-0.045em]">
              <AnimatedWord word={profile.firstName} delay={0.2} />{' '}
              <AnimatedWord word={profile.lastName} delay={0.32} className="text-gradient animate-shine pr-[0.04em]" />
            </h1>

            <FadeUp delay={0.55}>
              <p className="mt-6 flex flex-wrap items-center gap-x-2 font-mono text-[13px] text-muted-foreground md:text-sm">
                <span className="text-primary">~/</span>
                <span>{profile.role}</span>
                <span className="text-border">/</span>
                <span className="text-foreground/80">{profile.tagline}</span>
                <span className="inline-block h-4 w-[7px] translate-y-[1px] animate-pulse bg-primary/80" aria-hidden="true" />
              </p>
            </FadeUp>

            <FadeUp delay={0.65}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
                I design and ship <span className="font-serif text-[1.15em] text-foreground italic">production-grade</span> LLM
                systems, agentic AI architectures, and RAG pipelines — serving{' '}
                <span className="font-medium text-foreground">1000+ users</span> across multi-tenant SaaS on AWS.
              </p>
            </FadeUp>

            <FadeUp delay={0.78} className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <Button
                  asChild
                  size="lg"
                  className="group/cta relative h-12 overflow-hidden rounded-full px-6 text-[15px] shadow-[0_10px_40px_-10px_var(--brand)]"
                >
                  <a href="#projects" onClick={(e) => (e.preventDefault(), scrollTo('projects'))}>
                    <span className="absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,.35)_50%,transparent_75%)] bg-[length:250%_100%] opacity-0 transition-opacity group-hover/cta:animate-shine group-hover/cta:opacity-100" />
                    View my work
                    <ArrowRightIcon className="transition-transform duration-300 group-hover/cta:translate-x-1" />
                  </a>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button asChild variant="outline" size="lg" className="glass h-12 rounded-full px-6 text-[15px]">
                  <a href={profile.cv} download>
                    <DownloadIcon /> Download CV
                  </a>
                </Button>
              </Magnetic>
            </FadeUp>

            <FadeUp delay={0.9} className="mt-9 flex items-center gap-2">
              {socials.map(({ label, href, icon: Icon, external }) => (
                <Tooltip key={label}>
                  <TooltipTrigger asChild>
                    <a
                      href={href}
                      aria-label={label}
                      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
                      className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    >
                      <Icon className="size-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>{label}</TooltipContent>
                </Tooltip>
              ))}
            </FadeUp>
          </motion.div>

          {/* ---------- Visual ---------- */}
          <motion.div
            style={{ y: yVisual }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto aspect-square w-full max-w-[min(520px,92vw)]">
              <NeuralGlobe className="absolute -inset-[8%] h-[116%] w-[116%]" />

              <div className="pointer-events-none absolute inset-0 grid place-items-center">
                <div className="pointer-events-auto h-[72%] w-[58%]">
                  <TiltCard max={10} glow={false} className="rounded-[1.75rem]">
                    <div className="border-gradient relative h-full rounded-[1.75rem] bg-surface/70 p-1.5 shadow-2xl shadow-black/30 backdrop-blur-sm">
                      <div className="relative h-full overflow-hidden rounded-[1.4rem]">
                        <img
                          src={profile.photo}
                          alt="Portrait of Fahim Shahryer"
                          width={900}
                          height={807}
                          fetchPriority="high"
                          className="h-full w-full object-cover object-[50%_22%]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between font-mono text-[10.5px] text-white/85">
                          <span>{profile.location}</span>
                          <span className="flex items-center gap-1.5">
                            <span className="size-1.5 rounded-full bg-emerald-400" /> online
                          </span>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              </div>

              {/* floating chips */}
              <div className="glass absolute bottom-[3%] -left-1 flex animate-float items-center gap-3 rounded-2xl px-3.5 py-2.5 shadow-xl shadow-black/10 sm:left-0 md:-left-4">
                <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-2 text-primary-foreground">
                  <ZapIcon className="size-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[12.5px] font-semibold">Currently shipping</span>
                  <span className="block font-mono text-[11px] text-muted-foreground">{profile.currentlyShipping}</span>
                </span>
              </div>
              <div
                className="glass absolute top-[10%] right-0 flex animate-float items-center gap-2 rounded-full px-3 py-1.5 text-[12px] font-medium shadow-xl shadow-black/10 md:-right-3"
                style={{ animationDelay: '-3s' }}
              >
                <SparklesIcon className="size-3.5 text-primary" /> Agentic AI · RAG · MLOps
              </div>
            </div>
          </motion.div>
        </div>

        {/* ---------- Stats ---------- */}
        <FadeUp delay={1.05} className="mt-16 lg:mt-20">
          <dl className="glass grid grid-cols-2 overflow-hidden rounded-2xl md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`relative flex flex-col px-5 py-6 md:px-7 md:py-7 ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}
              >
                <dt className="order-2 mt-1 text-[13px] text-muted-foreground">{s.label}</dt>
                <dd className="text-4xl font-semibold tracking-tight md:text-5xl">
                  <span className="text-gradient">
                    <Counter value={s.value} suffix={s.suffix} />
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </FadeUp>
      </div>
    </section>
  )
}
