import { fitText } from './fitText'

type LabelTextProps = {
  text: string
  x: number
  y: number
  width: number
  height: number
  fill: string
}

export function LabelText({ text, x, y, width, height, fill }: LabelTextProps) {
  const { lines, fontSize } = fitText(text, width, height)

  return (
    <text
      fontSize={fontSize}
      fontWeight="800"
      fill={fill}
      style={{ fontStretch: '110%', letterSpacing: '-0.02em' }}
    >
      {lines.map((line, index) => (
        <tspan key={index} x={x} y={y + fontSize * (0.82 + index)}>
          {line}
        </tspan>
      ))}
    </text>
  )
}
