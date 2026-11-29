import { useId } from 'react'

export default function LogoMark({ className = 'h-10' }) {
  const id = useId()
  return (
    <svg viewBox="0 0 200 152" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#e8f3ff" />
          <stop offset=".55" stopColor="#1769ff" />
          <stop offset="1" stopColor="#0a2fd0" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2=".6">
          <stop offset="0" stopColor="#cfe6ff" />
          <stop offset=".45" stopColor="#1d63ff" />
          <stop offset="1" stopColor="#6a0cff" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id}a)`} d="M62 16Q72 8 86 8H190L152 48H80Q68 48 58 56L22 86V56Q22 48 30 42Z" />
      <path fill={`url(#${id}b)`} d="M62 90Q72 82 86 82H178L128 134Q118 144 104 144H40Q22 144 22 128V122Z" />
    </svg>
  )
}
