import type { ReactNode } from 'react'
import { ReactLenis } from 'lenis/react'
import { useReducedMotion } from 'motion/react'
import 'lenis/dist/lenis.css'

/** Buttery smooth scrolling (disabled for users who prefer reduced motion). */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <>
      {!reduce && (
        <ReactLenis
          root
          options={{
            lerp: 0.1,
            wheelMultiplier: 1,
            anchors: { offset: -88 },
          }}
        />
      )}
      {children}
    </>
  )
}
