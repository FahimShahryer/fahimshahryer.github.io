import { marquee } from '@/data/content'
import { cn } from '@/lib/utils'

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = [...marquee, ...marquee]
  return (
    <div
      className={cn('flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]', reverse && '[animation-direction:reverse]')}
      style={{ ['--marquee-duration' as string]: reverse ? '55s' : '45s' }}
    >
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span
            className={cn(
              'px-6 text-3xl font-semibold tracking-tight whitespace-nowrap transition-colors duration-300 md:px-8 md:text-5xl',
              i % 2 === (reverse ? 0 : 1)
                ? 'text-transparent [-webkit-text-stroke:1px_var(--muted-foreground)] hover:[-webkit-text-stroke-color:var(--primary)]'
                : 'text-foreground/85 hover:text-primary',
            )}
          >
            {t}
          </span>
          <span className="size-2 rotate-45 rounded-[2px] bg-gradient-to-br from-brand to-brand-2 opacity-70" />
        </span>
      ))}
    </div>
  )
}

export function Marquee() {
  return (
    <div aria-hidden="true" className="group relative space-y-4 overflow-hidden border-y bg-surface/30 py-8 mask-fade-x md:py-10">
      <Row />
      <Row reverse />
    </div>
  )
}
