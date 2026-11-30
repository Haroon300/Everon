import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const button = 'grid size-10 shrink-0 place-items-center rounded-full border border-electric/40 text-electric hover:bg-electric/15'

// Full-screen viewer. Uses <dialog> so focus stays inside and Esc closes it.
// The custom cursor sits below the dialog layer, so the normal cursor is restored here.
export default function Lightbox({ items, index, onChange, onClose }) {
  const ref = useRef(null)
  const item = items[index]
  const go = (dir) => onChange((index + dir + items.length) % items.length)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog.open) dialog.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      className="m-auto h-[min(88dvh,46rem)] max-h-none w-[min(92vw,40rem)] max-w-none flex-col rounded-2xl border border-electric/40 bg-void p-3 text-ink backdrop:bg-black/90 open:flex sm:p-4 [&,&_*]:!cursor-auto [&_button]:!cursor-pointer"
    >
      <button type="button" onClick={onClose} aria-label="Close" className={`${button} absolute top-2 right-2 z-10 bg-void/90`}>
        <X className="size-5" aria-hidden="true" />
      </button>
      {/* The frame keeps one size; each image is scaled to fit inside it. */}
      <div className="mt-12 min-h-0 flex-1 overflow-hidden rounded-lg bg-navy/50">
        <img src={item.src} alt={item.title} className="size-full object-contain" />
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button type="button" className={button} onClick={() => go(-1)} aria-label="Previous image">
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <p className="min-w-0 flex-1 truncate text-center">{item.title} · <span className="text-ice">{item.category}</span></p>
        <button type="button" className={button} onClick={() => go(1)} aria-label="Next image">
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </dialog>
  )
}
