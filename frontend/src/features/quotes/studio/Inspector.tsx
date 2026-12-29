import { Trash2 } from 'lucide-react'
import { useFormContext } from 'react-hook-form'
import { Button } from '../../../shared/ui/Button'
import { TextField } from '../../../shared/ui/TextField'
import type { RateBook } from '../../rate-book/api'
import { ManualConsumption } from '../components/ManualConsumption'
import { toNumber, type DraftValues } from '../draftForm'
import { FinishPicker } from './FinishPicker'
import { MaterialPicker } from './MaterialPicker'
import { QuantityField } from './QuantityField'

type InspectorProps = { index: number; rateBook: RateBook; onRemove?: () => void }

export function Inspector({ index, rateBook, onRemove }: InspectorProps) {
  const { register, formState } = useFormContext<DraftValues>()
  const errors = formState.errors.lines?.[index]
  const number = { setValueAs: toNumber }

  return (
    <div className="flex flex-col gap-5 p-5">
      <TextField
        label="Descripción"
        error={errors?.description?.message}
        {...register(`lines.${index}.description`)}
      />
      <div className="grid grid-cols-2 gap-3">
        <TextField
          label="Ancho (mm)"
          type="number"
          step="0.1"
          error={errors?.widthMm?.message}
          {...register(`lines.${index}.widthMm`, number)}
        />
        <TextField
          label="Alto (mm)"
          type="number"
          step="0.1"
          error={errors?.heightMm?.message}
          {...register(`lines.${index}.heightMm`, number)}
        />
      </div>
      <QuantityField index={index} />
      <MaterialPicker index={index} materials={rateBook.materials} />
      <FinishPicker index={index} finishes={rateBook.charges.filter((c) => c.isOptional)} />
      <ManualConsumption index={index} />
      {onRemove && (
        <Button type="button" variant="ghost" className="self-start" onClick={onRemove}>
          <Trash2 className="size-4" aria-hidden />
          Quitar esta etiqueta
        </Button>
      )}
    </div>
  )
}
