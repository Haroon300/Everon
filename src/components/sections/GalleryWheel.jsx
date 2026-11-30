import { ArrowLeft, ArrowRight } from 'lucide-react'
import Reveal from '../effects/Reveal.jsx'
import { useEffect, useRef, useState } from 'react'
import Section from '../layout/Section.jsx'
import { gallery } from '../../data/gallery.js'

// Drag or swipe the 3D wheel. It turns slowly on its own until touched.
export default function GalleryWheel() {
  const items = gallery.slice(0, 16)
  const step = 360 / Math.max(items.length, 8)
  const radius = Math.round(100 / Math.tan((step * Math.PI) / 360)) + 20
  const [angle, setAngle] = useState(0)
  const [touched, setTouched] = useState(false)
  const lastX = useRef(null)

  useEffect(() => {
    if (touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setAngle((a) => a - 0.25), 40)
    return () => clearInterval(timer)
  }, [touched])

  const down = (e) => {
    setTouched(true)
    lastX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e) => {
    if (lastX.current === null) return
    const delta = e.clientX - lastX.current
    lastX.current = e.clientX
    setAngle((a) => a + delta * 0.3)
  }
  const up = () => { lastX.current = null }
  const turn = (dir) => { setTouched(true); setAngle((a) => a + dir * step) }

  return (
    <Section id="featured" eyebrow="Featured work" title="Drag to explore" className="overflow-hidden">
      <Reveal effect="zoom">
      <div
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        className="relative h-64 touch-pan-y sm:h-80 select-none [perspective:1100px]"
      >
        <div
          className="absolute top-2 left-1/2 -ml-[90px] h-60 w-[180px] [scale:0.75] sm:top-8 sm:[scale:1] [transform-style:preserve-3d]"
          style={{ transform: `translateZ(-${radius}px) rotateY(${angle}deg)` }}
        >
          {items.map((item, i) => (
            <img
              key={item.src} src={item.src} alt={item.title} draggable="false"
              className="absolute inset-0 size-full rounded-xl border border-electric/40 object-cover [backface-visibility:hidden]"
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
            />
          ))}
        </div>
      </div>
      </Reveal>
      <Reveal className="mt-6 flex justify-center gap-3">
        <button className="panel px-5 py-2" onClick={() => turn(1)} aria-label="Previous artwork"><ArrowLeft className="size-5" aria-hidden="true" /></button>
        <a href="#gallery" className="btn-primary">Full gallery</a>
        <button className="panel px-5 py-2" onClick={() => turn(-1)} aria-label="Next artwork"><ArrowRight className="size-5" aria-hidden="true" /></button>
      </Reveal>
    </Section>
  )
}
