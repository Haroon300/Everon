import Section from '../layout/Section.jsx'
import SpotlightBox from '../ui/SpotlightBox.jsx'
import { services } from '../../data/services.js'

export default function Services() {
  return (
    <Section id="services" eyebrow="What we do" title="Our Services">
      <div className="flex flex-wrap justify-center gap-5">
        {services.map((s) => (
          <SpotlightBox key={s.title} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]">
            <span className="text-4xl">{s.icon}</span>
            <h3 className="mt-4 text-sm leading-6">{s.title}</h3>
            <p className="mt-3 text-slate-300">{s.text}</p>
          </SpotlightBox>
        ))}
      </div>
    </Section>
  )
}
