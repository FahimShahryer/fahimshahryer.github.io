import { ArrowUpRightIcon, AwardIcon, MedalIcon, TrophyIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { awards } from '@/data/content'
import { Accent, SectionHeading } from '@/components/section-heading'
import { Stagger, staggerItem } from '@/components/motion/reveal'
import { TiltCard } from '@/components/motion/tilt-card'

const iconFor = (title: string) => (/champion/i.test(title) ? TrophyIcon : /runner/i.test(title) ? MedalIcon : AwardIcon)

export function Awards() {
  return (
    <section id="awards" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          index="04"
          label="Recognition"
          title={
            <>
              Awards &amp; <Accent>recognition.</Accent>
            </>
          }
          lede="Highlights from competitions, programs, and research."
        />

        <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {awards.map((a) => {
            const Icon = iconFor(a.title)
            return (
              <motion.div key={a.title} variants={staggerItem}>
                <TiltCard max={3} className="rounded-2xl">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-surface/50 p-6 transition-colors duration-500 hover:border-primary/25 hover:bg-surface/80 md:p-8">
                    <span aria-hidden="true" className="pointer-events-none absolute -right-3 -bottom-8 font-sans text-[7.5rem] leading-none font-semibold tracking-tighter text-foreground/[0.035] transition-colors duration-500 group-hover:text-primary/[0.08]">
                      {a.year}
                    </span>
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl border bg-gradient-to-br from-brand/20 to-brand-2/5 text-primary">
                        <Icon className="size-5" />
                      </span>
                      <span className="rounded-full border bg-background/60 px-3 py-1 font-mono text-xs text-muted-foreground">{a.year}</span>
                    </div>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-balance">{a.title}</h3>
                    <p className="mt-1.5 text-sm font-medium text-primary">{a.org}</p>
                    <p className="mt-3 text-[15px] text-muted-foreground">{a.description}</p>
                    {a.certificate && (
                      <a
                        href={a.certificate}
                        target="_blank"
                        rel="noopener"
                        className="group/link relative mt-auto inline-flex w-fit items-center gap-1.5 pt-6 text-[13px] font-medium text-foreground/80 transition-colors hover:text-primary"
                      >
                        View certificate
                        <ArrowUpRightIcon className="size-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    )}
                  </article>
                </TiltCard>
              </motion.div>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
