// Glowing blue-to-violet circle from the artwork.
export default function OrbitRing({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none rounded-full animate-[spin-slow_18s_linear_infinite] ${className}`}
      style={{
        background: 'conic-gradient(from 200deg, #7fd4ff, #0a3dff, var(--color-void), #6a14ff, #2f8cff, #7fd4ff)',
        mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 3px))',
        filter: 'drop-shadow(0 0 14px #2f8cff)',
      }}
    />
  )
}
