import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import LogoMark from '../brand/LogoMark.jsx'

// Pass post.image (a URL) to replace the logo banner with a photo.
export default function BlogCard({ post }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="panel overflow-hidden">
      {post.image
        ? <img src={post.image} alt="" className="h-44 w-full object-cover" />
        : <div className="grid h-44 place-items-center bg-gradient-to-br from-[#07102f] via-royal/60 to-violet/60"><LogoMark className="h-20 opacity-80" /></div>}
      <div className="p-6">
        <p className="text-xs tracking-widest text-electric uppercase">{post.tag}</p>
        <h3 className="mt-2 text-sm leading-6">{post.title}</h3>
        <p className="mt-3 text-slate-300">{open ? post.body : post.excerpt}</p>
        <button className="mt-4 font-bold text-ice" onClick={() => setOpen(!open)} aria-expanded={open}>
          {open ? 'Show less' : <>Read more <ArrowRight className="ml-1 inline size-4" aria-hidden="true" /></>}
        </button>
      </div>
    </article>
  )
}
