import { Check } from 'lucide-react'
import Reveal from '../effects/Reveal.jsx'
import Section from '../layout/Section.jsx'

const included = ['A quote before work starts', 'Honest timeline', 'Progress updates', 'Personal or commercial use options']

export default function PricingCardTwo() {
  return (
    <Section id="custom-plan">
      <Reveal effect="zoom" className="rounded-3xl bg-gradient-to-r from-electric via-royal to-violet p-px">
        <div className="grid gap-8 rounded-3xl bg-void p-8 md:grid-cols-[2fr_1fr] md:p-12">
          <div>
            <h2 className="text-2xl">Custom Project</h2>
            <p className="mt-3 text-slate-300">Mix services into one project, for example a mascot design, its website and a plush version.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {included.map((f) => <li key={f}><Check className="mt-1 mr-2 inline size-4 align-[-2px] text-electric" aria-hidden="true" />{f}</li>)}
            </ul>
          </div>
          <div className="panel flex flex-col items-center justify-center p-6 text-center">
            <p className="text-slate-400">Price</p>
            <p className="my-3 text-3xl font-bold">Made to order</p>
            <a href="#contact" className="btn-primary">Tell us your idea</a>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
