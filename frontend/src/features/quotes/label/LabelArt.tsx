import { Barcode } from './Barcode'
import { FinishLayers } from './FinishLayers'
import { Halftone } from './Halftone'
import { inksFor } from './inks'
import { LabelDefs } from './LabelDefs'
import { LabelText } from './LabelText'
import type { LabelDesign } from './types'

const substrateFill = (id: string, { substrate }: LabelDesign) =>
  ({
    paper: '#ffffff',
    thermal: '#ffffff',
    clear: 'rgb(255 255 255 / 0.6)',
    metal: `url(#${id}-metal)`,
  })[substrate]

export function LabelArt({ id, design }: { id: string; design: LabelDesign }) {
  const { title, owner, width, height, substrate, finishes } = design
  const side = Math.min(width, height)
  const pad = side * 0.09
  const inks = inksFor(title, substrate, finishes.foil)
  const isThermal = substrate === 'thermal'
  const code = {
    width: Math.min(width * (isThermal ? 0.82 : 0.3), side * (isThermal ? 0.82 : 0.42)),
    height: Math.min(height * (isThermal ? 0.3 : 0.2), side * 0.3),
  }

  return (
    <>
      <LabelDefs
        id={id}
        width={width}
        height={height}
        radius={side * (finishes.dieCut ? 0.2 : 0.04)}
      />
      <g clipPath={`url(#${id}-shape)`}>
        <rect width={width} height={height} fill={substrateFill(id, design)} />
        <rect width={width} height={height} fill={inks.base} />
        {!isThermal && (
          <Halftone
            width={width}
            height={height}
            color={inks.shape}
            blend={inks.text === '#ffffff' ? 'normal' : 'multiply'}
          />
        )}
        <LabelText
          text={owner}
          x={pad}
          y={pad}
          width={width - pad * 2}
          height={height * 0.07}
          fill={inks.text}
        />
        <LabelText
          text={title}
          x={pad}
          y={pad + height * 0.1}
          width={width - pad * 2}
          height={height * 0.46}
          fill={finishes.foil ? `url(#${id}-foil)` : inks.text}
        />
        <Barcode
          x={width - pad - code.width}
          y={height - pad - code.height}
          width={code.width}
          height={code.height}
        />
        <FinishLayers id={id} design={design} />
      </g>
    </>
  )
}
