import { useState } from 'react'
import { useFieldArray, useFormContext } from 'react-hook-form'
import type { RateBook } from '../../rate-book/api'
import { emptyLine, type DraftValues } from '../draftForm'
import { toDesign } from '../label/toDesign'
import { EmptyMat } from './EmptyMat'
import type { Size } from './frame'
import { Inspector } from './Inspector'
import { LabelCanvas } from './LabelCanvas'
import { LabelTabs } from './LabelTabs'

type StudioProps = {
  values: DraftValues
  owner: string
  rateBook: RateBook
  readOnly: boolean
}

const DEFAULT_GAP_MM = 3

export function Studio({ values, owner, rateBook, readOnly }: StudioProps) {
  const { control, setValue } = useFormContext<DraftValues>()
  const { fields, append, remove } = useFieldArray({ control, name: 'lines' })
  const [selected, setSelected] = useState(0)
  const active = Math.min(selected, fields.length - 1)
  const designs = values.lines.map((line) => toDesign(line, owner, rateBook))
  const design = designs[active]

  const add = () => {
    append(emptyLine(rateBook.materials[0]?.id, `Etiqueta ${fields.length + 1}`))
    setSelected(fields.length)
  }

  const resizeTo = ({ width, height }: Size) => {
    const options = { shouldDirty: true, shouldValidate: true }
    setValue(`lines.${active}.widthMm`, width, options)
    setValue(`lines.${active}.heightMm`, height, options)
  }

  return (
    <div className="overflow-hidden rounded-panel border border-line bg-surface lg:grid lg:grid-cols-[1fr_22rem]">
      <div className="flex min-w-0 flex-col">
        <LabelTabs
          designs={designs}
          active={active}
          onSelect={setSelected}
          onAdd={readOnly ? undefined : add}
        />
        {design ? (
          <LabelCanvas
            key={active}
            design={design}
            gapMm={rateBook.waste?.gapMm ?? DEFAULT_GAP_MM}
            className="h-72 lg:h-auto lg:min-h-96 lg:flex-1"
            onResize={readOnly ? undefined : resizeTo}
          />
        ) : (
          <EmptyMat>
            {fields.length === 0
              ? 'Agrega la primera etiqueta para empezar a cotizar.'
              : 'Ingresa un ancho y un alto entre 5 y 1000 mm para ver la etiqueta.'}
          </EmptyMat>
        )}
      </div>
      {active >= 0 && (
        <fieldset disabled={readOnly} className="min-w-0">
          <Inspector
            key={fields[active].id}
            index={active}
            rateBook={rateBook}
            onRemove={!readOnly && fields.length > 1 ? () => remove(active) : undefined}
          />
        </fieldset>
      )}
    </div>
  )
}
