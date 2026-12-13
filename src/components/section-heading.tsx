import type { ReactNode } from 'react'
import { Reveal } from '@/components/motion/reveal'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  index: string
  label: string
  title: ReactNode
  lede?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ index, label, title, lede, align = 'left', className }: SectionHeadingProps) {
  const center = align === 'center'
  return (
    <Reveal className={cn('mb-14 md:mb-20', center && 'mx-auto text-center', className)}>
      <div className={cn('mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-primary uppercase', center && 'justify-center')}>
        <span className="tabular-nums">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-primary to-transparent" />
        <span className="text-muted-foreground">{label}</span>
      </div>
      <h2 className={cn('max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl lg:text-6xl', center && 'mx-auto')}>
        {title}
      </h2>
      {lede && (
        <p className={cn('mt-5 max-w-xl text-base text-pretty text-muted-foreground md:text-lg', center && 'mx-auto')}>{lede}</p>
      )}
    </Reveal>
  )
}

/** Serif italic accent for a word inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="font-serif font-normal tracking-normal text-gradient italic">{children}</span>
}
