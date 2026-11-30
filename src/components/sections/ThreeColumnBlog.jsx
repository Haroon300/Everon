import Reveal from '../effects/Reveal.jsx'
import Section from '../layout/Section.jsx'
import BlogCard from '../ui/BlogCard.jsx'
import { posts } from '../../data/posts.js'

export default function ThreeColumnBlog() {
  return (
    <Section id="blog" eyebrow="Blog" title="Tips from the studio">
      <div className="grid items-start gap-6 md:grid-cols-3">
        {posts.map((p, i) => (
          <Reveal key={p.title} delay={i * 140}><BlogCard post={p} /></Reveal>
        ))}
      </div>
    </Section>
  )
}
