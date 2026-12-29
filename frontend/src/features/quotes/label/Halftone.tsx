type HalftoneProps = { width: number; height: number; color: string; blend: 'multiply' | 'normal' }

const COLUMNS = 14
const MAX_ROWS = 24

export function Halftone({ width, height, color, blend }: HalftoneProps) {
  const step = Math.max(width / COLUMNS, height / MAX_ROWS)
  const rows = Math.ceil((height * 0.48) / step)
  const columns = Math.ceil(width / step) + 1

  return (
    <g fill={color} style={{ mixBlendMode: blend }}>
      {Array.from({ length: rows * columns }, (_, index) => {
        const row = Math.floor(index / columns)
        const column = index % columns
        return (
          <circle
            key={index}
            cx={(column + (row % 2) / 2) * step}
            cy={height - row * step}
            r={step * 0.72 * (1 - row / rows)}
          />
        )
      })}
    </g>
  )
}
