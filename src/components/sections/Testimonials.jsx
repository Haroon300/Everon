import { useState } from 'react'
import Section from '../layout/Section.jsx'
import ReviewCard from '../ui/ReviewCard.jsx'
import { reviews } from '../../data/reviews.js'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const go = (dir) => setI((i + dir + reviews.length) % reviews.length)

  return (
    <Section id="testimonials" eyebrow="Testimonials" title="Project stories">
      <div className="mx-auto max-w-2xl text-center text-lg" aria-live="polite">
        <ReviewCard review={reviews[i]} />
      </div>
      <div className="mt-6 flex items-center justify-center gap-4">
        <button className="panel px-4 py-2" onClick={() => go(-1)} aria-label="Previous testimonial">←</button>
        <span>{i + 1} / {reviews.length}</span>
        <button className="panel px-4 py-2" onClick={() => go(1)} aria-label="Next testimonial">→</button>
      </div>
    </Section>
  )
}
