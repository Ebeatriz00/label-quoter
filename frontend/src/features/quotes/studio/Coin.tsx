import { COIN_DIAMETER_MM, VIEW } from './frame'

const CENTRE_X = 780
const MARGIN = 16
const MIN_LABEL_RADIUS = 24

export function Coin({ scale }: { scale: number }) {
  const radius = (COIN_DIAMETER_MM / 2) * scale
  const y = VIEW.height - MARGIN - radius

  return (
    <g>
      <circle cx={CENTRE_X + 3} cy={y + 5} r={radius} fill="#000000" opacity="0.3" />
      <circle cx={CENTRE_X} cy={y} r={radius} fill="#c6ced4" />
      <circle
        cx={CENTRE_X}
        cy={y}
        r={radius * 0.86}
        fill="#dfe5e9"
        stroke="#94a2ad"
        strokeWidth={radius * 0.03}
      />
      {radius > MIN_LABEL_RADIUS && (
        <text
          x={CENTRE_X}
          y={y + radius * 0.2}
          textAnchor="middle"
          fontSize={radius * 0.58}
          fontWeight="800"
          fill="#41505c"
        >
          S/ 1
        </text>
      )}
    </g>
  )
}
