import { useState, type PointerEvent } from 'react'
import { frameFor, resize, type Edge, type Frame, type Size } from './frame'

type Drag = {
  edge: Edge
  start: Size
  frame: Frame
  pointer: { x: number; y: number }
  ratio: number
}

const screenRatio = (element: SVGGraphicsElement) => element.ownerSVGElement?.getScreenCTM()?.a ?? 1

export function useResize(size: Size, onResize?: (size: Size) => void) {
  const [drag, setDrag] = useState<Drag | null>(null)
  const frame = drag?.frame ?? frameFor(size)

  const handlers = (edge: Edge) => ({
    onPointerDown: (event: PointerEvent<SVGGElement>) => {
      event.preventDefault()
      event.currentTarget.setPointerCapture(event.pointerId)
      setDrag({
        edge,
        start: size,
        frame,
        pointer: { x: event.clientX, y: event.clientY },
        ratio: screenRatio(event.currentTarget) * frame.scale,
      })
    },
    onPointerMove: (event: PointerEvent<SVGGElement>) => {
      if (!drag) return
      const deltaX = (event.clientX - drag.pointer.x) / drag.ratio
      const deltaY = (event.clientY - drag.pointer.y) / drag.ratio
      onResize?.(resize(drag.start, drag.edge, deltaX, deltaY))
    },
    onPointerUp: () => setDrag(null),
    onPointerCancel: () => setDrag(null),
  })

  return { frame, dragging: drag !== null, handlers }
}
