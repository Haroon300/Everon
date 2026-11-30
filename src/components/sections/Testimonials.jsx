import { ArrowLeft, ArrowRight } from 'lucide-react'
import Reveal from '../effects/Reveal.jsx'
import { useState } from 'react'
import Section from '../layout/Section.jsx'
import ReviewCard from '../ui/ReviewCard.jsx'
import { reviews } from '../../data/reviews.js'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const go = (dir) => setI((i + dir + reviews.length) % reviews.length)

  return (
    <Section id="testimonials" eyebrow="Testimonials" title="Project stories">
      <Reveal effect="zoom" className="mx-auto max-w-2xl text-center text-lg" aria-live="polite">
        <ReviewCard review={reviews[i]} />
      </Reveal>
      <Reveal className="mt-6 flex items-center justify-center gap-4">
        <button className="panel px-4 py-2" onClick={() => go(-1)} aria-label="Previous testimonial"><ArrowLeft className="size-5" aria-hidden="true" /></button>
        <span>{i + 1} / {reviews.length}</span>
        <button className="panel px-4 py-2" onClick={() => go(1)} aria-label="Next testimonial"><ArrowRight className="size-5" aria-hidden="true" /></button>
      </Reveal>
    </Section>
  )
}
