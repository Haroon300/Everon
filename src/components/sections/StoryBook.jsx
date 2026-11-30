import Reveal from '../effects/Reveal.jsx'
import Section from '../layout/Section.jsx'
import Book from '../ui/Book.jsx'

const pages = [
  { title: '1. Share your idea', text: 'Send references, a description and your deadline.' },
  { title: '2. Agree the plan', text: 'We confirm the scope, price and timeline with you.' },
  { title: '3. Watch it grow', text: 'You receive progress updates and give feedback.' },
  { title: '4. Delivery', text: 'Your finished work arrives, ready to use or enjoy.' },
]

export default function StoryBook() {
  return (
    <Section id="process" eyebrow="Our process" title="From idea to delivery">
      <Reveal effect="flip"><Book title="The Everon Way" pages={pages} /></Reveal>
    </Section>
  )
}
