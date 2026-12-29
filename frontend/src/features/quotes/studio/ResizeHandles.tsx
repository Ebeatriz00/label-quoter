import type { useResize } from './useResize'
import type { Frame, Size } from './frame'

type ResizeHandlesProps = {
  frame: Frame
  size: Size
  handlers: ReturnType<typeof useResize>['handlers']
}

const HIT = 26

export function ResizeHandles({ frame, size, handlers }: ResizeHandlesProps) {
  const right = frame.x + size.width * frame.scale
  const bottom = frame.y + size.height * frame.scale
  const handles = [
    { edge: 'right', x: right, y: (frame.y + bottom) / 2, cursor: 'cursor-ew-resize' },
    { edge: 'bottom', x: (frame.x + right) / 2, y: bottom, cursor: 'cursor-ns-resize' },
    { edge: 'corner', x: right, y: bottom, cursor: 'cursor-nwse-resize' },
  ] as const

  return handles.map(({ edge, x, y, cursor }) => (
    <g
      key={edge}
      data-handle={edge}
      className={`touch-none ${cursor}`}
      transform={`translate(${x} ${y})`}
      {...handlers(edge)}
    >
      <circle r={HIT} fill="transparent" />
      <circle r="11" fill="#ffffff" stroke="#c4006a" strokeWidth="5" />
    </g>
  ))
}
