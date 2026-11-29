import useReveal from '../../hooks/useReveal.js'

export default function Section({ id, eyebrow, title, intro, children, className = '' }) {
  const [ref, visible] = useReveal()
  return (
    <section id={id} ref={ref} className={`relative px-5 py-20 ${className}`}>
      <div className={`relative mx-auto max-w-6xl transition duration-700 ${visible ? 'opacity-100' : 'translate-y-8 opacity-0'}`}>
        {title && (
          <header className="mb-12 text-center">
            {eyebrow && <p className="mb-3 text-xs tracking-[0.4em] text-electric uppercase">{eyebrow}</p>}
            <h2 className="text-2xl md:text-4xl">{title}</h2>
            {intro && <p className="mx-auto mt-4 max-w-2xl text-slate-300">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
