import { useEffect, useRef, useState } from 'react'

// True while the element is on screen or has been scrolled past.
// It resets once the element is below the screen again, so the effect replays.
export default function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true)
      else setVisible(entry.boundingClientRect.top < 0)
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return [ref, visible]
}
