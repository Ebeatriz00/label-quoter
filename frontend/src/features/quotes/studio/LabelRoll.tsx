import { LabelArt } from '../label/LabelArt'
import type { LabelDesign } from '../label/types'
import { VIEW, type Frame } from './frame'

type LabelRollProps = { id: string; design: LabelDesign; frame: Frame; gapMm: number }

const NEIGHBOUR_OPACITY = 0.4

export function LabelRoll({ id, design, frame, gapMm }: LabelRollProps) {
  const pitch = design.width + gapMm
  const span = VIEW.width / frame.scale
  const perSide = Math.ceil(span / pitch / 2) + 1
  const neighbours = Array.from({ length: perSide }, (_, index) => index + 1).flatMap((n) => [
    n,
    -n,
  ])

  return (
    <>
      <rect
        x={-span * 2}
        y={-gapMm}
        width={span * 5}
        height={design.height + gapMm * 2}
        fill="#ead9a4"
      />
      <g id={`${id}-label`}>
        <LabelArt id={id} design={design} />
      </g>
      {neighbours.map((position) => (
        <use
          key={position}
          href={`#${id}-label`}
          x={position * pitch}
          opacity={NEIGHBOUR_OPACITY}
        />
      ))}
      <rect
        width={design.width}
        height={design.height}
        rx={Math.min(design.width, design.height) * (design.finishes.dieCut ? 0.2 : 0.04)}
        fill="none"
        stroke={design.finishes.dieCut ? '#e5007e' : '#14222e'}
        strokeWidth={design.finishes.dieCut ? 2.5 : 1.5}
        strokeDasharray={design.finishes.dieCut ? '8 5' : undefined}
        vectorEffect="non-scaling-stroke"
      />
    </>
  )
}
