import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useFinePointer } from '@/hooks/use-media-query'
import { cn } from '@/lib/utils'

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, [data-cursor]'

/**
 * Custom cursor: a precise dot + a lagging ring that morphs over interactive
 * elements, plus a large ambient glow. The native cursor stays visible.
 * Only rendered on fine-pointer devices without reduced motion.
 */
export function Cursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  if (!fine || reduce) return null
  return <CursorInner />
}

function CursorInner() {
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const ringX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.5 })
  const glowX = useSpring(x, { stiffness: 60, damping: 20 })
  const glowY = useSpring(y, { stiffness: 60, damping: 20 })

  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const t = e.target as Element | null
      setHovering(!!t?.closest?.(INTERACTIVE))
    }
    const down = () => setPressed(true)
    const up = () => setPressed(false)
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [x, y])

  return (
    <div aria-hidden="true" className={cn('pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300', visible ? 'opacity-100' : 'opacity-0')}>
      {/* ambient glow */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="absolute -top-[300px] -left-[300px] size-[600px] rounded-full bg-[radial-gradient(circle,var(--glow),transparent_60%)] opacity-60"
      />
      {/* ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{ scale: pressed ? 0.8 : hovering ? 1.7 : 1 }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className={cn(
          'absolute -top-4 -left-4 size-8 rounded-full border transition-colors duration-300',
          hovering ? 'border-primary/60 bg-primary/10 backdrop-blur-[1px]' : 'border-foreground/25',
        )}
      />
      {/* dot */}
      <motion.div
        style={{ x, y }}
        animate={{ scale: hovering ? 0 : 1 }}
        className="absolute -top-[3px] -left-[3px] size-1.5 rounded-full bg-primary"
      />
    </div>
  )
}
