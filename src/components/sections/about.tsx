import { BotIcon, CloudIcon, NetworkIcon, QuoteIcon, ServerIcon, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import { about } from '@/data/content'
import { Accent, SectionHeading } from '@/components/section-heading'
import { Reveal, Stagger, staggerItem } from '@/components/motion/reveal'
import { RichText } from '@/components/rich-text'

const ICONS: Record<(typeof about.capabilities)[number]['icon'], LucideIcon> = {
  network: NetworkIcon,
  bot: BotIcon,
  server: ServerIcon,
  cloud: CloudIcon,
}

export function About() {
  return (
    <section id="about" className="relative border-y bg-surface/25 py-28 md:py-36">
      <div className="container">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              index="05"
              label="About"
              className="mb-10 md:mb-12"
              title={
                <>
                  From first principles to <Accent>production-grade</Accent> systems.
                </>
              }
            />

            <Reveal>
              <figure className="relative rounded-r-2xl border-l-2 border-primary/60 bg-gradient-to-r from-primary/[0.07] to-transparent py-5 pr-4 pl-6">
                <QuoteIcon aria-hidden="true" className="absolute -top-3 left-4 size-6 fill-primary/20 text-primary" />
                <blockquote className="font-serif text-2xl leading-snug text-pretty text-foreground/90 italic md:text-[1.75rem]">{about.lede}</blockquote>
              </figure>
            </Reveal>

            <div className="mt-8 space-y-5">
              {about.bio.map((p, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <p className="text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
                    <RichText text={p} />
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Stagger className="grid content-center gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {about.capabilities.map((c) => {
              const Icon = ICONS[c.icon]
              return (
                <motion.div
                  key={c.title}
                  variants={staggerItem}
                  className="group spotlight flex gap-4 rounded-2xl border bg-background/60 p-5 transition-all duration-500 hover:translate-x-1 hover:border-primary/25"
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect()
                    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
                    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
                  }}
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border bg-gradient-to-br from-brand/20 to-brand-2/5 text-primary transition-transform duration-500 group-hover:scale-110">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold tracking-tight">{c.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                  </div>
                </motion.div>
              )
            })}
          </Stagger>
        </div>
      </div>
    </section>
  )
}
