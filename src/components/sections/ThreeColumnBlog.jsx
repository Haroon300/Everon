import Section from '../layout/Section.jsx'
import BlogCard from '../ui/BlogCard.jsx'
import { posts } from '../../data/posts.js'

export default function ThreeColumnBlog() {
  return (
    <Section id="blog" eyebrow="Blog" title="Tips from the studio">
      <div className="grid items-start gap-6 md:grid-cols-3">
        {posts.map((p) => <BlogCard key={p.title} post={p} />)}
      </div>
    </Section>
  )
}
