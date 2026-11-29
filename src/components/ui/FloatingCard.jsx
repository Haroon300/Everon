export default function FloatingCard({ children, delay = 0, className = '' }) {
  return (
    <div className={`panel animate-[float_6s_ease-in-out_infinite] p-4 shadow-[0_0_30px_rgb(47_140_255/0.25)] backdrop-blur ${className}`} style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  )
}
