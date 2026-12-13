import { useCallback, useEffect } from 'react'
import { useLenis } from 'lenis/react'

const OFFSET = -88

/** Smooth-scroll to a section id (uses Lenis when active, native otherwise). */
export function useScrollTo() {
  const lenis = useLenis()
  return useCallback(
    (id: string) => {
      const target = id === 'top' ? 0 : document.getElementById(id)
      if (target === null) return
      if (lenis) {
        lenis.scrollTo(target, { offset: id === 'top' ? 0 : OFFSET, duration: 1.4 })
        return
      }
      const top = typeof target === 'number' ? 0 : target.getBoundingClientRect().top + window.scrollY + OFFSET
      window.scrollTo({ top, behavior: 'smooth' })
    },
    [lenis],
  )
}

/** Pause smooth scrolling while an overlay (dialog / sheet) is open. */
export function useLenisLock(locked: boolean) {
  const lenis = useLenis()
  useEffect(() => {
    if (!lenis) return
    if (locked) lenis.stop()
    else lenis.start()
  }, [lenis, locked])
}
