import { useState } from 'react'

// Flips on hover with a mouse, and on tap or Enter elsewhere.
export default function FlippingProductCard({ icon: Icon, title, front, back }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <button
      type="button"
      aria-pressed={flipped}
      onClick={() => setFlipped(!flipped)}
      className="group h-80 w-full text-left [perspective:1000px]"
    >
      <div className={`relative size-full transition-transform duration-700 [transform-style:preserve-3d] [@media(hover:hover)]:group-hover:[transform:rotateY(180deg)] ${flipped ? '[transform:rotateY(180deg)]' : ''}`}>
        <div className="panel absolute inset-0 flex flex-col items-center justify-center p-6 text-center [backface-visibility:hidden]">
          <Icon className="size-16 text-electric" strokeWidth={1.4} aria-hidden="true" />
          <h3 className="mt-6 text-lg">{title}</h3>
          <p className="mt-3 text-slate-300">{front}</p>
        </div>
        <div className="absolute inset-0 flex [transform:rotateY(180deg)] flex-col items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-royal to-violet p-6 text-center text-white [backface-visibility:hidden]">
          <p className="text-lg">{back}</p>
          <a href="#contact" onClick={(e) => e.stopPropagation()} className="mt-6 rounded-full bg-white px-5 py-2 font-bold text-royal">Ask for a quote</a>
        </div>
      </div>
    </button>
  )
}
