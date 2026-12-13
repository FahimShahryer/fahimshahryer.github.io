import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { useTheme } from '@/components/providers/theme-provider'
import { cn } from '@/lib/utils'

type RGB = [number, number, number]
const PALETTE: Record<'dark' | 'light', { a: RGB; b: RGB; lineAlpha: number; dotAlpha: number }> = {
  dark: { a: [52, 211, 153], b: [34, 211, 238], lineAlpha: 0.32, dotAlpha: 0.95 },
  light: { a: [5, 150, 105], b: [8, 145, 178], lineAlpha: 0.28, dotAlpha: 0.85 },
}

const BINS = 6
const rgba = ([r, g, b]: RGB, a: number) => `rgba(${r},${g},${b},${a.toFixed(3)})`
const mix = (c1: RGB, c2: RGB, t: number): RGB => [
  Math.round(c1[0] + (c2[0] - c1[0]) * t),
  Math.round(c1[1] + (c2[1] - c1[1]) * t),
  Math.round(c1[2] + (c2[2] - c1[2]) * t),
]

/**
 * Interactive 3D "neural" globe rendered on a 2D canvas (no WebGL deps).
 * - Fibonacci-distributed nodes on a sphere, linked to nearest neighbours
 * - Auto-rotates, tilts toward the cursor, drag to spin with inertia
 * - Signal pulses travel along random synapses
 * - Pauses off-screen / in background tabs; static for reduced motion
 */
export function NeuralGlobe({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const colors = PALETTE[theme]
    const small = window.innerWidth < 768
    const N = small ? 380 : 640
    const K = 3
    const THRESH = small ? 0.27 : 0.21

    /* ---- geometry ---- */
    const P = new Float32Array(N * 3)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const phi = i * golden
      const j = 1 + (Math.random() - 0.5) * 0.05
      P[i * 3] = Math.cos(phi) * r * j
      P[i * 3 + 1] = y * j
      P[i * 3 + 2] = Math.sin(phi) * r * j
    }
    const edgeList: number[] = []
    const seen = new Set<number>()
    for (let i = 0; i < N; i++) {
      const best: [number, number][] = []
      for (let k = 0; k < N; k++) {
        if (k === i) continue
        const dx = P[i * 3] - P[k * 3]
        const dy = P[i * 3 + 1] - P[k * 3 + 1]
        const dz = P[i * 3 + 2] - P[k * 3 + 2]
        const d = dx * dx + dy * dy + dz * dz
        if (d > THRESH * THRESH) continue
        best.push([d, k])
      }
      best.sort((a, b) => a[0] - b[0])
      for (const [, k] of best.slice(0, K)) {
        const key = i < k ? i * N + k : k * N + i
        if (seen.has(key)) continue
        seen.add(key)
        edgeList.push(i, k)
      }
    }
    const E = new Uint16Array(edgeList)
    const edgeCount = E.length / 2

    /* ---- projection buffers ---- */
    const sx = new Float32Array(N)
    const sy = new Float32Array(N)
    const sz = new Float32Array(N)
    const ss = new Float32Array(N)

    /* ---- pulses ---- */
    type Pulse = { e: number; t: number; speed: number }
    const pulses: Pulse[] = []
    const spawnPulse = () => pulses.push({ e: Math.floor(Math.random() * edgeCount), t: 0, speed: 0.012 + Math.random() * 0.02 })

    /* ---- state ---- */
    let w = 0
    let h = 0
    let dpr = 1
    const AUTO = reduce ? 0 : 0.0016
    let rotY = 0.6
    let rotX = -0.32
    let velY = AUTO
    let tiltX = 0
    let tiltY = 0
    let targetTiltX = 0
    let targetTiltY = 0
    let dragging = false
    let lastX = 0
    let lastY = 0
    let raf = 0
    let running = false
    let visible = true

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!running) draw()
    }

    const draw = () => {
      if (!dragging) {
        velY += (AUTO - velY) * 0.025
        rotY += velY
      }
      tiltX += (targetTiltX - tiltX) * 0.06
      tiltY += (targetTiltY - tiltY) * 0.06

      const ay = rotY + tiltY
      const ax = rotX + tiltX
      const cy = Math.cos(ay)
      const syn = Math.sin(ay)
      const cx = Math.cos(ax)
      const sxn = Math.sin(ax)
      const R = Math.min(w, h) * 0.4
      const ox = w / 2
      const oy = h / 2
      const fov = 2.6

      for (let i = 0; i < N; i++) {
        const x = P[i * 3]
        const y = P[i * 3 + 1]
        const z = P[i * 3 + 2]
        const x1 = x * cy + z * syn
        const z1 = -x * syn + z * cy
        const y2 = y * cx - z1 * sxn
        const z2 = y * sxn + z1 * cx
        const s = fov / (fov + z2)
        sx[i] = ox + x1 * R * s
        sy[i] = oy + y2 * R * s
        sz[i] = z2
        ss[i] = s
      }

      ctx.clearRect(0, 0, w, h)

      // core glow
      const g = ctx.createRadialGradient(ox, oy, R * 0.1, ox, oy, R * 1.25)
      g.addColorStop(0, rgba(colors.a, theme === 'dark' ? 0.12 : 0.08))
      g.addColorStop(0.6, rgba(colors.b, 0.04))
      g.addColorStop(1, rgba(colors.b, 0))
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(ox, oy, R * 1.25, 0, Math.PI * 2)
      ctx.fill()

      // synapses, bucketed by depth (front = z -1 → bright)
      ctx.lineWidth = 0.7
      for (let b = BINS - 1; b >= 0; b--) {
        ctx.beginPath()
        for (let e = 0; e < edgeCount; e++) {
          const a = E[e * 2]
          const c = E[e * 2 + 1]
          const depth = (sz[a] + sz[c]) * 0.5
          const bin = Math.min(BINS - 1, Math.max(0, Math.floor(((depth + 1) / 2) * BINS)))
          if (bin !== b) continue
          ctx.moveTo(sx[a], sy[a])
          ctx.lineTo(sx[c], sy[c])
        }
        const t = b / (BINS - 1)
        ctx.strokeStyle = rgba(mix(colors.a, colors.b, t), colors.lineAlpha * (1 - t) ** 1.6 + 0.02)
        ctx.stroke()
      }

      // nodes
      for (let b = BINS - 1; b >= 0; b--) {
        ctx.beginPath()
        for (let i = 0; i < N; i++) {
          const bin = Math.min(BINS - 1, Math.max(0, Math.floor(((sz[i] + 1) / 2) * BINS)))
          if (bin !== b) continue
          const r = 1.15 * ss[i]
          ctx.moveTo(sx[i] + r, sy[i])
          ctx.arc(sx[i], sy[i], r, 0, Math.PI * 2)
        }
        const t = b / (BINS - 1)
        ctx.fillStyle = rgba(mix(colors.a, colors.b, t), colors.dotAlpha * (1 - t) ** 1.3 + 0.05)
        ctx.fill()
      }

      // pulses
      if (!reduce) {
        if (pulses.length < (small ? 10 : 18) && Math.random() < 0.18) spawnPulse()
        for (let p = pulses.length - 1; p >= 0; p--) {
          const pulse = pulses[p]
          pulse.t += pulse.speed
          if (pulse.t >= 1) {
            pulses.splice(p, 1)
            continue
          }
          const a = E[pulse.e * 2]
          const c = E[pulse.e * 2 + 1]
          const depth = (sz[a] + sz[c]) * 0.5
          if (depth > 0.35) continue // only show on the visible hemisphere
          const px = sx[a] + (sx[c] - sx[a]) * pulse.t
          const py = sy[a] + (sy[c] - sy[a]) * pulse.t
          const fade = Math.sin(pulse.t * Math.PI)
          ctx.fillStyle = rgba(colors.b, 0.18 * fade)
          ctx.beginPath()
          ctx.arc(px, py, 6, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = rgba(theme === 'dark' ? [236, 253, 245] : colors.a, 0.95 * fade)
          ctx.beginPath()
          ctx.arc(px, py, 1.8, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (running || reduce || !visible || document.hidden) return
      running = true
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(raf)
    }

    /* ---- interaction ---- */
    const onWindowMove = (e: PointerEvent) => {
      if (dragging || reduce) return
      const r = canvas.getBoundingClientRect()
      const nx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth
      const ny = (e.clientY - (r.top + r.height / 2)) / window.innerHeight
      targetTiltY = nx * 0.6
      targetTiltX = ny * 0.4
    }
    const onDown = (e: PointerEvent) => {
      dragging = true
      lastX = e.clientX
      lastY = e.clientY
      canvas.setPointerCapture(e.pointerId)
      canvas.style.cursor = 'grabbing'
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      lastX = e.clientX
      lastY = e.clientY
      velY = dx * 0.006
      rotY += velY
      rotX = Math.max(-1.2, Math.min(1.2, rotX + dy * 0.004))
      if (!running) draw()
    }
    const onUp = (e: PointerEvent) => {
      dragging = false
      canvas.style.cursor = ''
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    const ro = new ResizeObserver(resize)
    const onVis = () => (document.hidden ? stop() : start())

    resize()
    io.observe(canvas)
    ro.observe(canvas)
    window.addEventListener('pointermove', onWindowMove, { passive: true })
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    document.addEventListener('visibilitychange', onVis)
    start()

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onWindowMove)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [theme, reduce])

  return (
    <canvas
      ref={canvasRef}
      data-cursor
      aria-label="Interactive 3D neural network globe. Drag to rotate."
      role="img"
      className={cn('cursor-grab touch-pan-y select-none', className)}
    />
  )
}
