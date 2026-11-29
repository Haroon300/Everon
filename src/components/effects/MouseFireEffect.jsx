import ParticleCanvas from './ParticleCanvas.jsx'

// Blue-violet flame to match the theme. Hue 210 to 270.
const spawn = (x, y) => ({
  x: x + (Math.random() - 0.5) * 10, y,
  vx: (Math.random() - 0.5) * 0.8, vy: -1 - Math.random() * 2,
  life: 30 + Math.random() * 25, size: 8 + Math.random() * 10,
})

const draw = (ctx, p, t) => {
  const r = p.size * t + 1
  const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r)
  g.addColorStop(0, `hsla(${210 + (1 - t) * 60}, 100%, ${45 + t * 35}%, ${t})`)
  g.addColorStop(1, 'transparent')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2)
  ctx.fill()
}

export default function MouseFireEffect() {
  return <ParticleCanvas spawn={spawn} draw={draw} count={4} />
}
