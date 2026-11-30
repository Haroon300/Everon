import { Plus } from 'lucide-react'
import Reveal from '../effects/Reveal.jsx'
import Section from '../layout/Section.jsx'
import { faqs } from '../../data/faqs.js'

export default function FaqSection() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Common questions">
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((f, i) => (
          <Reveal key={f.q} effect={i % 2 ? 'right' : 'left'}>
          <details name="faq" className="group panel p-5">
            <summary className="flex list-none justify-between gap-4 font-bold">
              {f.q}<Plus className="size-5 shrink-0 text-electric transition group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="mt-3 text-slate-300">{f.a}</p>
          </details>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
