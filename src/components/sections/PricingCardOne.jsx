import Section from '../layout/Section.jsx'
import { plans } from '../../data/pricing.js'

export default function PricingCardOne() {
  return (
    <Section id="pricing" eyebrow="Pricing" title="Choose your path" intro="Every project is different, so tell us what you need.">
      <div className="grid items-center gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <article key={p.name} className={`panel flex flex-col p-7 ${p.featured ? 'border-electric shadow-[0_0_40px_rgb(47_140_255/0.3)] md:py-11' : ''}`}>
            <h3 className="text-base">{p.name}</h3>
            <p className="mt-1 text-slate-400">{p.note}</p>
            <p className="mt-5 text-3xl font-bold">{p.price}</p>
            <ul className="my-6 space-y-3">
              {p.features.map((f) => <li key={f}><span className="mr-2 text-electric">✓</span>{f}</li>)}
            </ul>
            <a href="#contact" className="btn-primary text-center">Enquire</a>
          </article>
        ))}
      </div>
    </Section>
  )
}
