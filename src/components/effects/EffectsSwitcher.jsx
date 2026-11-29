import { useState } from 'react'
import MouseFireEffect from './MouseFireEffect.jsx'
import MouseSmokeEffect from './MouseSmokeEffect.jsx'
import MouseParticleEffect from './MouseParticleEffect.jsx'

const effects = {
  Particles: MouseParticleEffect,
  Fire: MouseFireEffect,
  Smoke: MouseSmokeEffect,
  Off: null,
}

// One effect at a time keeps the site smooth.
export default function EffectsSwitcher() {
  // Mouse effects only make sense with a mouse; touch devices skip them to save battery.
  const [hasMouse] = useState(() => window.matchMedia('(pointer: fine)').matches)
  const [name, setName] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'Off' : 'Particles')
  const Effect = effects[name]

  if (!hasMouse) return null

  return (
    <>
      {Effect && <Effect key={name} />}
      <label className="panel fixed bottom-4 left-4 z-40 flex items-center gap-2 px-3 py-2 text-sm backdrop-blur">
        Effect
        <select value={name} onChange={(e) => setName(e.target.value)} className="rounded bg-navy px-1 py-0.5">
          {Object.keys(effects).map((key) => <option key={key}>{key}</option>)}
        </select>
      </label>
    </>
  )
}
