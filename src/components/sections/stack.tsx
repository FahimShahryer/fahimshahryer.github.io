import { BoxesIcon, BrainIcon, CloudIcon, DatabaseIcon, TerminalIcon, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { skills, type SkillGroup } from '@/data/content'
import { Accent, SectionHeading } from '@/components/section-heading'
import { Stagger, staggerItem } from '@/components/motion/reveal'
import { TiltCard } from '@/components/motion/tilt-card'
import { cn } from '@/lib/utils'

const ICONS: Record<SkillGroup['icon'], LucideIcon> = {
  brain: BrainIcon,
  boxes: BoxesIcon,
  cloud: CloudIcon,
  database: DatabaseIcon,
  terminal: TerminalIcon,
}

const SPANS = ['md:col-span-3', 'md:col-span-3', 'md:col-span-2', 'md:col-span-2', 'md:col-span-2']

export function Stack() {
  return (
    <section id="skills" className="relative border-y bg-surface/25 py-28 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]" />
      <div className="relative container">
        <SectionHeading
          index="03"
          label="Stack"
          title={
            <>
              Tools, frameworks &amp; <Accent>infrastructure.</Accent>
            </>
          }
          lede="The systems I reach for to design and ship production AI."
        />

        <Stagger className="grid grid-cols-1 gap-4 md:grid-cols-6">
          {skills.map((group, i) => {
            const Icon = ICONS[group.icon]
            return (
              <motion.div key={group.title} variants={staggerItem} className={SPANS[i]}>
                <TiltCard max={3} className="rounded-2xl">
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-background/60 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-primary/25 md:p-7">
                    <div className="flex items-start justify-between">
                      <span className="grid size-11 place-items-center rounded-xl border bg-gradient-to-br from-brand/20 to-brand-2/5 text-primary transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                        <Icon className="size-5" />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">{String(group.items.length).padStart(2, '0')}</span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold tracking-tight">{group.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{group.blurb}</p>
                    <ul className={cn('mt-6 flex flex-wrap gap-2', i < 2 && 'md:mt-8')}>
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-full border bg-surface/60 px-3 py-1.5 text-[13px] text-foreground/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/10 hover:text-foreground"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </motion.div>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
