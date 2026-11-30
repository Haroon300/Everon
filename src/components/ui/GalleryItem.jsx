import { useState } from 'react'
import AnimatedLoadingSkeleton from './AnimatedLoadingSkeleton.jsx'

export default function GalleryItem({ item, onClick }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <button onClick={onClick} className="group relative block w-full aspect-[4/5] overflow-hidden rounded-xl border border-electric/25">
      {!loaded && <AnimatedLoadingSkeleton className="absolute inset-0" />}
      <img src={item.src} alt={item.title} loading="lazy" onLoad={() => setLoaded(true)}
        className={`size-full object-cover transition duration-500 group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`} />
      <span className="absolute inset-x-0 bottom-0 translate-y-full bg-void/85 p-3 text-sm transition group-hover:translate-y-0 group-focus-visible:translate-y-0">
        {item.title}
      </span>
    </button>
  )
}
