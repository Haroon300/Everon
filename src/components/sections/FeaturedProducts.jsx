import { Heart, PawPrint, Printer } from 'lucide-react'
import Reveal from '../effects/Reveal.jsx'
import Section from '../layout/Section.jsx'
import FlippingProductCard from '../ui/FlippingProductCard.jsx'

const products = [
  { icon: Heart, title: 'Custom Plush', front: 'Your character, huggable.', back: 'Send a reference sheet, preferred size and colours.' },
  { icon: PawPrint, title: 'Fursuits', front: 'Bring your fursona to life.', back: 'Choose a head, partial or full suit. We confirm measurements before starting.' },
  { icon: Printer, title: '3D Prints', front: 'From screen to shelf.', back: 'Send your model or describe the figure, prop or part you need.' },
]

export default function FeaturedProducts() {
  return (
    <Section id="products" eyebrow="Made for you" title="Handmade & printed" intro="Hover or tap a card to flip it.">
      <div className="grid gap-6 md:grid-cols-3">
        {products.map((p, i) => (
          <Reveal key={p.title} effect="flip" delay={i * 140}><FlippingProductCard {...p} /></Reveal>
        ))}
      </div>
    </Section>
  )
}
