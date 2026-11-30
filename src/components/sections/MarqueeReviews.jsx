import Reveal from '../effects/Reveal.jsx'
import Section from '../layout/Section.jsx'
import ReviewCard from '../ui/ReviewCard.jsx'
import { reviews } from '../../data/reviews.js'

// The list is rendered twice so the loop has no gap. Hover to pause.
export default function MarqueeReviews() {
  return (
    <Section id="reviews" eyebrow="Reviews" title="Client words" className="overflow-hidden">
      {[false, true].map((reverse) => (
        <Reveal key={String(reverse)} effect={reverse ? 'right' : 'left'} className="group mb-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="flex w-max animate-[marquee_35s_linear_infinite] group-hover:[animation-play-state:paused]" style={{ animationDirection: reverse ? 'reverse' : 'normal' }}>
            {[...reviews, ...reviews].map((r, i) => (
              <div key={i} aria-hidden={i >= reviews.length || reverse} className="w-80 shrink-0 pr-5">
                <ReviewCard review={r} />
              </div>
            ))}
          </div>
        </Reveal>
      ))}
    </Section>
  )
}
