import Reveal from '../effects/Reveal.jsx'
import LogoMark from '../brand/LogoMark.jsx'
import Wordmark from '../brand/Wordmark.jsx'
import { site } from '../../data/site.js'

export default function Footer() {
  return (
    <footer className="border-t border-electric/15 px-5 pt-12 pb-24 text-center">
      <Reveal effect="zoom"><LogoMark className="mx-auto h-12" /></Reveal>
      <Reveal effect="zoom"><Wordmark className="mx-auto mt-4 h-5" /></Reveal>
      <Reveal><p className="mt-4 text-xs tracking-[0.4em] text-ice uppercase">{site.tagline}</p></Reveal>
      <Reveal><a className="mt-4 inline-block break-all hover:text-electric" href={`mailto:${site.email}`}>{site.email}</a></Reveal>
      <Reveal>
      <p className="mt-6 text-sm text-slate-400">
        © {new Date().getFullYear()} {site.name}. All artworks are reserved. Do not use without permission.
      </p>
      </Reveal>
    </footer>
  )
}
