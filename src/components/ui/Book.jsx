import { useState } from 'react'

// A 3D book: open the cover, then turn through the pages.
export default function Book({ title, pages }) {
  const [page, setPage] = useState(-1)
  const open = page >= 0

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative h-96 w-64 [perspective:1400px] sm:w-72">
        <div className="absolute inset-0 flex flex-col justify-center rounded-r-xl bg-slate-100 p-7 text-[#07102f] shadow-2xl">
          {open && (
            <>
              <h3 className="text-base">{pages[page].title}</h3>
              <p className="mt-4">{pages[page].text}</p>
              <span className="absolute right-5 bottom-4 text-sm text-[#52617a]">{page + 1} / {pages.length}</span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => setPage(0)}
          tabIndex={open ? -1 : 0}
          aria-label={`Open ${title}`}
          className={`absolute inset-0 flex origin-left flex-col items-center justify-center rounded-r-xl border-l-8 border-electric bg-gradient-to-br from-[#07102f] via-royal to-violet p-6 text-white transition duration-1000 [backface-visibility:hidden] ${open ? 'pointer-events-none [transform:rotateY(-160deg)]' : '[transform:rotateY(-18deg)] hover:[transform:rotateY(-32deg)]'}`}
        >
          <span className="font-display text-xl">{title}</span>
          <span className="mt-4 text-sm text-[#a9d4ff]">Tap to open</span>
        </button>
      </div>
      <div className="flex gap-3">
        <button className="panel px-5 py-2 disabled:opacity-40" disabled={!open} onClick={() => setPage(page - 1)}>Back</button>
        <button className="btn-primary disabled:opacity-40" disabled={page === pages.length - 1} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  )
}
