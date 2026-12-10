import { useEffect, useRef } from 'react'

type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string; size: number }
type Rocket = { x: number; y: number; vy: number; ty: number; color: string }

const PALETTE = ['#ff4d4d', '#ffd54a', '#4dd2ff', '#7dff7d', '#ff8ad8', '#ffffff', '#ffa94d']

export function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const parts: P[] = []
    const rockets: Rocket[] = []
    const launch = () => {
      rockets.push({
        x: w * (0.15 + Math.random() * 0.7),
        y: h,
        vy: -(7 + Math.random() * 3),
        ty: h * (0.12 + Math.random() * 0.35),
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      })
    }
    const burst = (x: number, y: number, color: string) => {
      const n = reduce ? 20 : 70
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.2
        const s = 1.5 + Math.random() * 3.2
        parts.push({
          x, y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          life: 0,
          max: 55 + Math.random() * 30,
          color: Math.random() < 0.25 ? '#ffffff' : color,
          size: 1.6 + Math.random() * 1.6,
        })
      }
    }

    const timeouts = Array.from({ length: 4 }, (_, i) => window.setTimeout(launch, i * 250))
    const iv = window.setInterval(launch, reduce ? 1800 : 650)

    let raf = 0
    const tick = () => {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,0.22)'
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]
        r.y += r.vy
        ctx.fillStyle = '#fff'
        ctx.fillRect(r.x - 1, r.y, 2, 8)
        if (r.y <= r.ty) {
          burst(r.x, r.y, r.color)
          rockets.splice(i, 1)
        }
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.life++
        p.vy += 0.045
        p.vx *= 0.985
        p.vy *= 0.985
        p.x += p.vx
        p.y += p.vy
        if (p.life > p.max) {
          parts.splice(i, 1)
          continue
        }
        ctx.globalAlpha = 1 - p.life / p.max
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearInterval(iv)
      timeouts.forEach(clearTimeout)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-20 h-full w-full" />
}
