import Reveal from '../effects/Reveal.jsx'
import Section from '../layout/Section.jsx'
import BlogCard from '../ui/BlogCard.jsx'
import ReviewCard from '../ui/ReviewCard.jsx'
import { posts } from '../../data/posts.js'
import { reviews } from '../../data/reviews.js'

// One highlighted article beside two reviews.
export default function BlogWithTestimonials() {
  return (
    <Section id="journal" eyebrow="Journal" title="Read & hear">
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <Reveal effect="left"><BlogCard post={posts[0]} /></Reveal>
        <div className="grid gap-6">
          {reviews.slice(0, 2).map((r, i) => (
            <Reveal key={r.role} effect="right" delay={i * 150}><ReviewCard review={r} /></Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
