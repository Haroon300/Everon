import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import LogoMark from '../brand/LogoMark.jsx'
import Wordmark from '../brand/Wordmark.jsx'
import AnimatedUnderlineText from '../ui/AnimatedUnderlineText.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'
import { navLinks } from '../../data/site.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-electric/15 bg-void/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 transition-[padding] [[data-scrolled]_&]:py-1.5">
        <a href="#top" className="flex items-center gap-3" aria-label="Everon home">
          <LogoMark className="h-8" />
          <Wordmark className="h-3 sm:h-3.5" />
        </a>
        <div className="flex items-center gap-2 md:order-last">
          <ThemeToggle />
          <button type="button" aria-label={open ? 'Close menu' : 'Open menu'} className="grid size-10 place-items-center rounded-full border border-electric/40 text-electric md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
        <ul className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto flex-col gap-5 bg-void p-6 md:static md:mr-5 md:ml-auto md:flex md:flex-row md:bg-transparent md:p-0`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                <AnimatedUnderlineText>{link.label}</AnimatedUnderlineText>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
