import { formatNumber } from '../../../shared/format/format'

type MeasureProps = { x: number; y: number; millimetres: number; vertical?: boolean }

const PILL = { width: 116, height: 40 }

export function Measure({ x, y, millimetres, vertical }: MeasureProps) {
  return (
    <g transform={`translate(${x} ${y})${vertical ? ' rotate(-90)' : ''}`}>
      <rect
        x={-PILL.width / 2}
        y={-PILL.height / 2}
        width={PILL.width}
        height={PILL.height}
        rx="8"
        fill="#14222e"
      />
      <text textAnchor="middle" y="8" fontSize="23" fontWeight="700" fill="#ffffff">
        {formatNumber(millimetres)} mm
      </text>
    </g>
  )
}
