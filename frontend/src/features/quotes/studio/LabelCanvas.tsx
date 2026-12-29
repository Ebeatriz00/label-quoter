import { useId } from 'react'
import { cn } from '../../../shared/ui/cn'
import type { LabelDesign } from '../label/types'
import { Coin } from './Coin'
import { gridStep, VIEW, type Size } from './frame'
import { LabelRoll } from './LabelRoll'
import { Mat } from './Mat'
import { Measure } from './Measure'
import { ResizeHandles } from './ResizeHandles'
import { useResize } from './useResize'

type LabelCanvasProps = {
  design: LabelDesign
  gapMm: number
  className?: string
  onResize?: (size: Size) => void
}

export function LabelCanvas({ design, gapMm, className, onResize }: LabelCanvasProps) {
  const id = useId()
  const { frame, dragging, handlers } = useResize(design, onResize)
  const { scale, x, y } = frame

  return (
    <div className={cn('relative overflow-hidden bg-mat', className)}>
      <svg
        viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`${design.title}, etiqueta de ${design.width} por ${design.height} milímetros a escala`}
        className="absolute inset-0 size-full"
      >
        <Mat id={id} frame={frame} />
        <g
          style={{ transform: `translate(${x}px, ${y}px) scale(${scale})` }}
          className={cn(!dragging && 'transition-transform duration-300 ease-out')}
        >
          <LabelRoll id={id} design={design} frame={frame} gapMm={gapMm} />
        </g>
        <Coin scale={scale} />
        <Measure
          x={x + (design.width * scale) / 2}
          y={y - gapMm * scale - 32}
          millimetres={design.width}
        />
        <Measure
          vertical
          x={x - 26}
          y={y + (design.height * scale) / 2}
          millimetres={design.height}
        />
        {onResize && <ResizeHandles frame={frame} size={design} handlers={handlers} />}
      </svg>
      <p className="pointer-events-none absolute bottom-3 left-4 text-xs font-medium text-white">
        Cada cuadro mide {gridStep(scale)} mm
      </p>
    </div>
  )
}
