export default function AnimatedUnderlineText({ children, className = '' }) {
  return (
    <span className={`group relative inline-block ${className}`}>
      {children}
      <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-gradient-to-r from-electric to-violet transition-transform duration-300 group-hover:scale-x-100" />
    </span>
  )
}
