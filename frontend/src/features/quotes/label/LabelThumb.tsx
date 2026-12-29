import { useId } from 'react'
import { LabelArt } from './LabelArt'
import type { LabelDesign } from './types'

export function LabelThumb({ design, className }: { design: LabelDesign; className?: string }) {
  const id = useId()

  return (
    <svg viewBox={`0 0 ${design.width} ${design.height}`} aria-hidden="true" className={className}>
      <LabelArt id={id} design={design} />
    </svg>
  )
}
