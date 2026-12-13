import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { BriefcaseIcon, GraduationCapIcon } from 'lucide-react'
import { education, experience } from '@/data/content'
import { Accent, SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/motion/reveal'
import { TiltCard } from '@/components/motion/tilt-card'
import { RichText } from '@/components/rich-text'
import { cn } from '@/lib/utils'

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 75%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  return (
    <section id="experience" className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeading
          index="01"
          label="Experience"
          title={
            <>
              Building things <Accent>people use.</Accent>
            </>
          }
          lede="A timeline of roles, products, and measurable impact."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Sticky side column */}
          <div className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              <Reveal>
                <div className="rounded-2xl border bg-surface/50 p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl border bg-gradient-to-br from-brand/20 to-brand-2/10 text-primary">
                      <BriefcaseIcon className="size-[18px]" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold">2.5+ years</div>
                      <div className="text-[13px] text-muted-foreground">in production AI &amp; research</div>
                    </div>
                  </div>
                  <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                    {[
                      ['3', 'roles'],
                      ['1000+', 'users'],
                      ['5+', 'tenants'],
                    ].map(([v, l]) => (
                      <div key={l} className="rounded-xl border bg-background/50 py-3">
                        <div className="text-lg font-semibold tracking-tight">{v}</div>
                        <div className="font-mono text-[10.5px] tracking-wider text-muted-foreground uppercase">{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="rounded-2xl border bg-surface/50 p-6">
                  <div className="flex items-start gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border bg-gradient-to-br from-brand/20 to-brand-2/10 text-primary">
                      <GraduationCapIcon className="size-[18px]" />
                    </span>
                    <div>
                      <div className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">Education</div>
                      <div className="mt-1 text-[15px] leading-snug font-semibold">{education.degree}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{education.school}</p>
                  <p className="mt-1 font-mono text-xs text-primary">{education.date}</p>
                  <p className="mt-4 border-t pt-4 text-[13px] leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">Thesis:</span> {education.thesis}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Timeline */}
          <div ref={timelineRef} className="relative lg:col-span-8">
            <div aria-hidden="true" className="absolute top-3 bottom-3 left-[11px] w-px bg-border" />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: progress }}
              className="absolute top-3 bottom-3 left-[11px] w-px origin-top bg-gradient-to-b from-brand via-brand-2 to-brand-3 shadow-[0_0_12px_var(--brand)]"
            />
            <ol className="relative space-y-6">

            {experience.map((job, i) => (
              <Reveal as="li" key={job.company} delay={i * 0.06} className="relative pl-10 md:pl-12">
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute top-7 left-0 grid size-[23px] place-items-center rounded-full border bg-background',
                    job.current && 'border-primary/50',
                  )}
                >
                  {job.current && <span className="absolute inset-0 animate-ping rounded-full bg-primary/30" />}
                  <span className={cn('size-2 rounded-full', job.current ? 'bg-primary shadow-[0_0_10px_var(--brand)]' : 'bg-muted-foreground/50')} />
                </span>

                <TiltCard max={2.5}>
                  <article className={cn('rounded-2xl border bg-surface/50 p-6 transition-colors duration-500 hover:bg-surface/80 md:p-8', job.current && 'border-gradient')}>
                    <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{job.role}</h3>
                        <p className="mt-1 text-[15px] font-medium text-primary">{job.company}</p>
                      </div>
                      <span className="inline-flex items-center gap-2 rounded-full border bg-background/60 px-3 py-1 font-mono text-[11.5px] text-muted-foreground">
                        {job.current && <span className="size-1.5 rounded-full bg-primary" />}
                        {job.date}
                      </span>
                    </header>

                    <ul className="mt-6 space-y-3.5">
                      {job.bullets.map((b, j) => (
                        <li key={j} className="relative pl-5 text-[15px] leading-relaxed text-muted-foreground">
                          <span aria-hidden="true" className="absolute top-[0.7em] left-0 h-px w-2.5 bg-primary/70" />
                          <RichText text={b} />
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5 border-t pt-5">
                      {job.tags.map((t) => (
                        <span key={t} className="rounded-full border bg-background/50 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                </TiltCard>
              </Reveal>
            ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
