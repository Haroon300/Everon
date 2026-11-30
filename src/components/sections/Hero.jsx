import Reveal from '../effects/Reveal.jsx'
import { BookOpen, Heart, Monitor, Printer } from 'lucide-react'
import GradientBackground from '../effects/GradientBackground.jsx'
import DotPattern from '../effects/DotPattern.jsx'
import OrbitRing from '../brand/OrbitRing.jsx'
import LogoMark from '../brand/LogoMark.jsx'
import Wordmark from '../brand/Wordmark.jsx'
import AnimatedShinyText from '../ui/AnimatedShinyText.jsx'
import FloatingCard from '../ui/FloatingCard.jsx'
import { site } from '../../data/site.js'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pt-24 pb-16 text-center">
      <div className="parallax-slow absolute inset-0">
        <GradientBackground />
        <DotPattern />
      </div>
      <div className="relative flex flex-col items-center">
        <Reveal effect="zoom" className="parallax-logo relative grid aspect-square @container w-[min(92vw,38rem,max(62svh,18rem))] place-items-center">
          <OrbitRing className="absolute inset-0" />
          <div className="flex w-[72%] flex-col items-center">
            <LogoMark className="w-[48%] drop-shadow-[0_0_25px_#0a3dff]" />
            <h1 className="mt-6 w-full"><Wordmark className="w-full" /></h1>
            <p className="mt-4 text-[length:clamp(0.5rem,2.6cqw,0.875rem)] whitespace-nowrap tracking-[0.35em] uppercase">{site.category}</p>
            <p className="mt-3 text-[length:clamp(0.5rem,2.6cqw,0.875rem)] whitespace-nowrap italic tracking-[0.3em] uppercase">
              <AnimatedShinyText>{site.tagline}</AnimatedShinyText>
            </p>
          </div>
        </Reveal>
        <Reveal delay={200}>
        <p className="mt-8 max-w-xl text-lg text-slate-300">
          Art, websites and handmade creations, built around personality and detail.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a href="#contact" className="btn-primary">Start a project</a>
          <a href="#gallery" className="panel px-6 py-3 font-bold">View gallery</a>
        </div>
        </Reveal>
      </div>
      <Reveal effect="zoom" delay={300} className="absolute top-32 left-[6%] hidden xl:block">
        <FloatingCard><BookOpen className="mr-2 inline size-5 text-electric" aria-hidden="true" />Comic Art</FloatingCard>
      </Reveal>
      <Reveal effect="zoom" delay={300} className="absolute top-44 right-[7%] hidden xl:block">
        <FloatingCard delay={-2}><Printer className="mr-2 inline size-5 text-electric" aria-hidden="true" />3D Printing</FloatingCard>
      </Reveal>
      <Reveal effect="zoom" delay={300} className="absolute bottom-40 left-[10%] hidden xl:block">
        <FloatingCard delay={-4}><Heart className="mr-2 inline size-5 text-electric" aria-hidden="true" />Soft Toys</FloatingCard>
      </Reveal>
      <Reveal effect="zoom" delay={300} className="absolute right-[10%] bottom-52 hidden xl:block">
        <FloatingCard delay={-1}><Monitor className="mr-2 inline size-5 text-electric" aria-hidden="true" />Web Development</FloatingCard>
      </Reveal>
    </section>
  )
}
