// A card with a light that follows the pointer.
export default function SpotlightBox({ children, className = '' }) {
  const move = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`)
  }
  return (
    <div onPointerMove={move} className={`group panel relative overflow-hidden p-6 ${className}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: 'radial-gradient(240px circle at var(--x) var(--y), rgb(47 140 255 / .3), transparent 70%)' }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
