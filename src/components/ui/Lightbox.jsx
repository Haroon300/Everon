import { useEffect, useRef } from 'react'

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
      className="m-auto max-h-[96dvh] max-w-[92vw] rounded-2xl border border-electric/40 bg-void p-4 text-ink backdrop:bg-black/90 [&,&_*]:!cursor-auto [&_button]:!cursor-pointer"
    >
      <img src={item.src} alt={item.title} className="mx-auto max-h-[calc(100dvh-12rem)] max-w-full rounded-lg object-contain" />
      <p className="mt-3 text-center">{item.title} · <span className="text-ice">{item.category}</span></p>
      <div className="mt-3 flex flex-wrap justify-center gap-2 sm:gap-3">
        <button className="panel px-5 py-2" onClick={() => go(-1)}>Previous</button>
        <button className="panel px-5 py-2" onClick={onClose}>Close</button>
        <button className="panel px-5 py-2" onClick={() => go(1)}>Next</button>
      </div>
    </dialog>
  )
}
