import { useEffect, useRef } from 'react'

// Shared engine for the fire, smoke and particle mouse effects.
export default function ParticleCanvas({ spawn, draw, count = 3, blend = 'lighter' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let particles = []
    let frame

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    const move = (e) => {
      for (let i = 0; i < count; i++) particles.push({ ...spawn(e.clientX, e.clientY), age: 0 })
      particles = particles.slice(-350)
    }
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.globalCompositeOperation = blend
      particles = particles.filter((p) => {
        p.age += 1
        p.x += p.vx
        p.y += p.vy
        if (p.age >= p.life) return false
        draw(ctx, p, 1 - p.age / p.life)
        return true
      })
      frame = requestAnimationFrame(tick)
    }

    resize()
    tick()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
    }
  }, [spawn, draw, count, blend])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50" />
}
