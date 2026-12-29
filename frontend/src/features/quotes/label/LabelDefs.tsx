type LabelDefsProps = { id: string; width: number; height: number; radius: number }

export function LabelDefs({ id, width, height, radius }: LabelDefsProps) {
  return (
    <defs>
      <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#e8edf0" />
        <stop offset="0.3" stopColor="#a4b1bb" />
        <stop offset="0.48" stopColor="#ffffff" />
        <stop offset="0.7" stopColor="#b3bfc8" />
        <stop offset="1" stopColor="#8494a0" />
      </linearGradient>
      <linearGradient id={`${id}-foil`} x1="0" y1="0" x2="1" y2="0.6">
        <stop offset="0" stopColor="#b8860b" />
        <stop offset="0.3" stopColor="#ffe9a3" />
        <stop offset="0.55" stopColor="#d9a514" />
        <stop offset="0.8" stopColor="#fff3c4" />
        <stop offset="1" stopColor="#b8860b" />
      </linearGradient>
      <radialGradient id={`${id}-varnish`} cx="0.3" cy="0.2" r="0.9">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.85" />
        <stop offset="0.35" stopColor="#ffffff" stopOpacity="0.15" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </radialGradient>
      <clipPath id={`${id}-shape`}>
        <rect width={width} height={height} rx={radius} />
      </clipPath>
    </defs>
  )
}
