import { gridStep, VIEW, type Frame } from './frame'

const BLEED = 1000

export function Mat({ id, frame }: { id: string; frame: Frame }) {
  const step = gridStep(frame.scale) * frame.scale

  return (
    <>
      <defs>
        <pattern
          id={`${id}-grid`}
          x={frame.x}
          y={frame.y}
          width={step}
          height={step}
          patternUnits="userSpaceOnUse"
        >
          <path d={`M${step} 0H0V${step}`} fill="none" stroke="#ffffff" strokeOpacity="0.16" />
        </pattern>
      </defs>
      <rect
        x={-BLEED}
        y={-BLEED}
        width={VIEW.width + BLEED * 2}
        height={VIEW.height + BLEED * 2}
        fill={`url(#${id}-grid)`}
      />
    </>
  )
}
