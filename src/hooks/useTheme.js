import { useEffect, useState } from 'react'

const KEY = 'everon-theme'

function readSaved() {
  try { return localStorage.getItem(KEY) } catch { return null }
}

// Uses the visitor's saved choice, otherwise follows the device setting.
// index.html applies the first theme before React loads, to avoid a flash.
export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f5f8ff' : '#02030c')
  }, [theme])

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: light)')
    const follow = (e) => { if (!readSaved()) setTheme(e.matches ? 'light' : 'dark') }
    query.addEventListener('change', follow)
    return () => query.removeEventListener('change', follow)
  }, [])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem(KEY, next) } catch { /* storage blocked: choice lasts for this visit */ }
    setTheme(next)
  }

  return [theme, toggle]
}
