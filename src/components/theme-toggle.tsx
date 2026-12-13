import { AnimatePresence, motion } from 'motion/react'
import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from '@/components/providers/theme-provider'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            toggle({ x: r.left + r.width / 2, y: r.top + r.height / 2 })
          }}
          className={cn(
            'relative grid size-9 place-items-center overflow-hidden rounded-full border border-border bg-background/40 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground',
            className,
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ y: 14, opacity: 0, rotate: -90 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              exit={{ y: -14, opacity: 0, rotate: 90 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid place-items-center"
            >
              {isDark ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </TooltipTrigger>
      <TooltipContent>{isDark ? 'Light mode' : 'Dark mode'}</TooltipContent>
    </Tooltip>
  )
}
