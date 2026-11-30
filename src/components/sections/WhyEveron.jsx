import Reveal from '../effects/Reveal.jsx'
import Section from '../layout/Section.jsx'
import DotPattern from '../effects/DotPattern.jsx'

const points = [
  ['Clear communication', 'You always know what is happening and what we need from you.'],
  ['Honest timelines', 'We agree on dates we can actually meet.'],
  ['Regular updates', 'See your project take shape and give feedback along the way.'],
  ['Collaborative process', 'We work with you from the first conversation to final delivery.'],
]

export default function WhyEveron() {
  return (
    <Section id="about" eyebrow="Welcome to Everon" title="What makes Everon different">
      <DotPattern />
      <ol className="relative grid gap-5 md:grid-cols-2">
        {points.map(([title, text], i) => (
          <Reveal as="li" key={title} effect={i % 2 ? 'right' : 'left'} delay={(i % 2) * 100} className="panel p-6">
            <span className="font-display text-2xl text-electric">0{i + 1}</span>
            <h3 className="mt-3 text-base">{title}</h3>
            <p className="mt-2 text-slate-300">{text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
