export default function AnimatedShinyText({ children, className = '' }) {
  return (
    <span
      className={`inline-block animate-[shine_5s_linear_infinite] bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: 'linear-gradient(110deg, var(--color-electric) 30%, var(--color-shine) 50%, #8a3cff 70%)',
        backgroundSize: '200% auto',
      }}
    >
      {children}
    </span>
  )
}
