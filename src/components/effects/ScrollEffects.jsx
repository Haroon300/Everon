import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

// Progress bar, hero parallax, compact navbar and back-to-top button.
export default function ScrollEffects() {
  const [progress, setProgress] = useState(0)
  const [far, setFar] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll-y', Math.min(y, window.innerHeight * 1.5))
      root.toggleAttribute('data-scrolled', y > 40)
      setProgress(max > 0 ? y / max : 0)
      setFar(y > window.innerHeight)
    }
    const onScroll = () => { frame ||= requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-electric to-violet"
        style={{ transform: `scaleX(${progress})` }} />
      {far && (
        <button type="button" onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top"
          className="btn-primary fixed right-4 bottom-4 z-40 !p-3">
          <ArrowUp className="size-5" aria-hidden="true" />
        </button>
      )}
    </>
  )
}
