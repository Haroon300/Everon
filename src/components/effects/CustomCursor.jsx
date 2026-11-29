import { useEffect, useRef, useState } from 'react'

// Arrow pointer plus a trailing ring. Disabled on touch screens.
export default function CustomCursor() {
  const arrow = useRef(null)
  const ring = useRef(null)
  const [enabled] = useState(() => window.matchMedia('(pointer: fine)').matches)

  useEffect(() => {
    if (!enabled) return
    let x = -100, y = -100, rx = x, ry = y, hover = false, frame
    const move = (e) => {
      x = e.clientX
      y = e.clientY
      hover = !!e.target.closest?.('a, button')
      document.documentElement.classList.add('has-custom-cursor')
      arrow.current.style.opacity = ring.current.style.opacity = 1
    }
    const leave = () => { arrow.current.style.opacity = ring.current.style.opacity = 0 }
    const tick = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      arrow.current.style.transform = `translate(${x}px, ${y}px)`
      ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${hover ? 1.6 : 1})`
      frame = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    tick()
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <div ref={ring} className="fixed top-0 left-0 z-[100] size-9 rounded-full border border-electric opacity-0 shadow-[0_0_14px_#2f8cff]" />
      <svg ref={arrow} viewBox="0 0 24 24" className="fixed top-0 left-0 z-[101] size-6 opacity-0">
        <path d="M0 0L22 9L12 12L8 22Z" fill="#2f8cff" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
