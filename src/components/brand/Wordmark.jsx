// "EVERON" with the three-bar E used in the artwork.
export default function Wordmark({ className = 'h-4' }) {
  return (
    <svg viewBox="0 0 440 50" className={className} role="img" aria-label="Everon">
      <g fill="currentColor">
        {[0, 140].map((x) => (
          <path key={x} d={`M${x} 3h48v8h-48zM${x} 21h42v8h-42zM${x} 39h48v8h-48z`} />
        ))}
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="8" strokeLinejoin="round">
        <path d="M66 3L94 43L122 3" />
        <path d="M214 47V7H249Q262 7 262 18T249 29H214M240 29L264 47" />
        <rect x="288" y="7" width="58" height="36" rx="17" />
        <path d="M376 47V7L428 43V3" />
      </g>
    </svg>
  )
}
