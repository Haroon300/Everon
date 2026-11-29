import Section from '../layout/Section.jsx'
import { faqs } from '../../data/faqs.js'

export default function FaqSection() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Common questions">
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((f) => (
          <details key={f.q} name="faq" className="group panel p-5">
            <summary className="flex list-none justify-between gap-4 font-bold">
              {f.q}<span className="text-electric transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-slate-300">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
