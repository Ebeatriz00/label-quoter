import type { LabelDesign } from './types'

export function FinishLayers({ id, design }: { id: string; design: LabelDesign }) {
  const { width, height, finishes } = design
  const slant = height * 0.35

  return (
    <>
      {finishes.varnish && (
        <ellipse
          cx={width * 0.42}
          cy={height * 0.92}
          rx={width * 0.42}
          ry={height * 0.34}
          fill={`url(#${id}-varnish)`}
        />
      )}
      {finishes.gloss && (
        <path
          d={`M${width * 0.55 + slant} 0H${width * 0.78 + slant}L${width * 0.78 - slant} ${height}H${width * 0.55 - slant}Z`}
          fill="#ffffff"
          opacity="0.38"
          className="animate-gloss"
        />
      )}
    </>
  )
}
