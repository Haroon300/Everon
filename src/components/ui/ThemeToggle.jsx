import { Moon, Sun } from 'lucide-react'
import useTheme from '../../hooks/useTheme.js'

export default function ThemeToggle() {
  const [theme, toggle] = useTheme()
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label}
      className="grid size-10 place-items-center rounded-full border border-electric/40 text-electric transition hover:bg-electric/15">
      {theme === 'dark' ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
    </button>
  )
}
