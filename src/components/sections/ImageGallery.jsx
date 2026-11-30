import Reveal from '../effects/Reveal.jsx'
import { useState } from 'react'
import Section from '../layout/Section.jsx'
import GalleryItem from '../ui/GalleryItem.jsx'
import Lightbox from '../ui/Lightbox.jsx'
import { gallery } from '../../data/gallery.js'

export default function ImageGallery() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const categories = ['All', ...new Set(gallery.map((g) => g.category))]
  const shown = filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)

  return (
    <Section id="gallery" eyebrow="Portfolio" title="All Work">
      <Reveal className="mb-8 flex flex-wrap justify-center gap-3">
        {categories.map((c) => (
          <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
            className={`rounded-full border px-4 py-1.5 ${filter === c ? 'border-transparent bg-gradient-to-r from-royal to-violet text-white' : 'border-electric/30'}`}>
            {c}
          </button>
        ))}
      </Reveal>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {shown.map((item, i) => (
          <Reveal key={item.src} effect="zoom" delay={(i % 4) * 90}>
            <GalleryItem item={item} onClick={() => setActive(i)} />
          </Reveal>
        ))}
      </div>
      {active !== null && <Lightbox items={shown} index={active} onChange={setActive} onClose={() => setActive(null)} />}
    </Section>
  )
}
