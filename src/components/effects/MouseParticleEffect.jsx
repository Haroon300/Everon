import ParticleCanvas from './ParticleCanvas.jsx'

const colors = ['#7fd4ff', '#2f8cff', '#6a14ff', '#b04dff']

const spawn = (x, y) => ({
  x, y,
  vx: (Math.random() - 0.5) * 3, vy: (Math.random() - 0.5) * 3,
  life: 25 + Math.random() * 30, size: 1 + Math.random() * 2.5,
  color: colors[Math.floor(Math.random() * colors.length)],
})

const draw = (ctx, p, t) => {
  ctx.globalAlpha = t
  ctx.fillStyle = p.color
  ctx.beginPath()
  ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
  ctx.fill()
  ctx.globalAlpha = 1
}

export default function MouseParticleEffect() {
  return <ParticleCanvas spawn={spawn} draw={draw} />
}
