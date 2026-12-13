import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative grid size-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-brand to-brand-2 font-mono text-[13px] font-semibold text-primary-foreground shadow-[0_0_24px_-6px_var(--brand)]',
        className,
      )}
    >
      <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,.45)_50%,transparent_70%)] bg-[length:250%_100%] animate-shine" />
      <span className="relative">FS</span>
    </span>
  )
}
