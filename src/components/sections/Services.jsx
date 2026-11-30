import Reveal from '../effects/Reveal.jsx'
import IconBadge from '../ui/IconBadge.jsx'
import Section from '../layout/Section.jsx'
import SpotlightBox from '../ui/SpotlightBox.jsx'
import { services } from '../../data/services.js'

export default function Services() {
  return (
    <Section id="services" eyebrow="What we do" title="Our Services">
      <div className="flex flex-wrap justify-center gap-5">
        {services.map((s, i) => (
          <Reveal key={s.title} effect="zoom" delay={(i % 4) * 90} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(25%-0.9375rem)]">
          <SpotlightBox className="h-full">
            <IconBadge icon={s.icon} />
            <h3 className="mt-4 text-sm leading-6">{s.title}</h3>
            <p className="mt-3 text-slate-300">{s.text}</p>
          </SpotlightBox>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
