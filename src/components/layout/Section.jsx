import Reveal from '../effects/Reveal.jsx'

export default function Section({ id, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`relative overflow-x-clip px-5 py-20 ${className}`}>
      <div className="relative mx-auto max-w-6xl">
        {title && (
          <header className="mb-12 text-center">
            {eyebrow && <Reveal as="p" effect="left" className="mb-3 text-xs tracking-[0.4em] text-electric uppercase">{eyebrow}</Reveal>}
            <Reveal as="h2" effect="zoom" delay={80} className="text-2xl md:text-4xl">{title}</Reveal>
            {intro && <Reveal as="p" delay={160} className="mx-auto mt-4 max-w-2xl text-slate-300">{intro}</Reveal>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
