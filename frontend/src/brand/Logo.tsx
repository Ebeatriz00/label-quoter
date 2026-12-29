export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="6" fill="#fff" />
      <g style={{ mixBlendMode: 'multiply' }}>
        <circle cx="12.5" cy="12.5" r="7" fill="#00a4dc" />
        <circle cx="19.5" cy="12.5" r="7" fill="#e5007e" style={{ mixBlendMode: 'multiply' }} />
        <circle cx="16" cy="19" r="7" fill="#ffd400" style={{ mixBlendMode: 'multiply' }} />
      </g>
    </svg>
  )
}
