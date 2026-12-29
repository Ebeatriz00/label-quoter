type BarcodeProps = { x: number; y: number; width: number; height: number }

const BARS = [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 1, 3, 1, 2, 2, 1, 1, 3, 1, 2]
const TOTAL = BARS.reduce((sum, bar) => sum + bar, 0)

export function Barcode({ x, y, width, height }: BarcodeProps) {
  const pad = height * 0.12
  const unit = (width - pad * 2) / TOTAL
  const offsets = BARS.map((_, index) => BARS.slice(0, index).reduce((sum, bar) => sum + bar, 0))

  return (
    <g>
      <rect x={x} y={y} width={width} height={height} fill="#ffffff" />
      {BARS.map((bar, index) =>
        index % 2 === 0 ? (
          <rect
            key={index}
            x={x + pad + offsets[index] * unit}
            y={y + pad}
            width={bar * unit}
            height={height - pad * 2}
            fill="#14222e"
          />
        ) : null,
      )}
    </g>
  )
}
