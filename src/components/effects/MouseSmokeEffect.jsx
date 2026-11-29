import ParticleCanvas from './ParticleCanvas.jsx'

const spawn = (x, y) => ({
  x, y,
  vx: (Math.random() - 0.5) * 0.7, vy: -0.3 - Math.random() * 0.8,
  life: 60 + Math.random() * 40, size: 10 + Math.random() * 12,
})

const draw = (ctx, p, t) => {
  const r = p.size + (1 - t) * 35
  const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r)
  g.addColorStop(0, `rgba(110, 135, 200, ${t * 0.14})`)
  g.addColorStop(1, 'transparent')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
  ctx.fill()
}

export default function MouseSmokeEffect() {
  return <ParticleCanvas spawn={spawn} draw={draw} count={2} blend="source-over" />
}
