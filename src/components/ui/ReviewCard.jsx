import { isSample } from '../../data/reviews.js'

export default function ReviewCard({ review }) {
  return (
    <figure className="panel h-full p-5">
      {isSample && <span className="rounded bg-violet/20 px-2 py-0.5 text-xs font-bold uppercase">Sample</span>}
      <blockquote className="mt-3 text-slate-200">{review.text}</blockquote>
      <figcaption className="mt-4 text-sm text-ice">{review.name} · {review.role}</figcaption>
    </figure>
  )
}
