// Slowly moving blue and violet glows with diagonal light streaks.
export default function GradientBackground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="absolute -top-40 -left-40 size-[34rem] animate-[drift_12s_ease-in-out_infinite] rounded-full bg-royal/35 blur-[120px]" />
      <div className="absolute -right-40 -bottom-40 size-[34rem] animate-[drift_16s_ease-in-out_infinite_reverse] rounded-full bg-violet/35 blur-[120px]" />
      {['top-[18%] -left-20', 'top-[8%] left-[20%]', 'bottom-[12%] right-[8%]', 'bottom-[28%] -right-24'].map((pos) => (
        <div key={pos} className={`absolute h-px w-96 -rotate-45 bg-gradient-to-r from-transparent via-electric to-transparent ${pos}`} />
      ))}
    </div>
  )
}
