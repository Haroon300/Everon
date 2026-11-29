export default function AnimatedLoadingSkeleton({ className = '' }) {
  return (
    <div className={`relative overflow-hidden bg-navy ${className}`} aria-hidden="true">
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.4s_infinite] bg-gradient-to-r from-transparent via-electric/25 to-transparent" />
    </div>
  )
}
