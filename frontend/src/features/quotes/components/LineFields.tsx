import { useFormContext, useWatch } from 'react-hook-form'
import { Button } from '../../../shared/ui/Button'
import { Select } from '../../../shared/ui/Select'
import { TextField } from '../../../shared/ui/TextField'
import type { RateBook } from '../../rate-book/api'
import { toNumber, type DraftValues } from '../draftForm'
import { FinishesField } from './FinishesField'

type LineFieldsProps = {
  index: number
  rateBook: RateBook
  onRemove?: () => void
}

export function LineFields({ index, rateBook, onRemove }: LineFieldsProps) {
  const { register, control, formState } = useFormContext<DraftValues>()
  const isManual = useWatch({ control, name: `lines.${index}.isManual` })
  const errors = formState.errors.lines?.[index]
  const number = { setValueAs: toNumber }

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-medium">Línea {index + 1}</h3>
        {onRemove && (
          <Button type="button" variant="ghost" onClick={onRemove}>
            Quitar
          </Button>
        )}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Descripción"
          error={errors?.description?.message}
          {...register(`lines.${index}.description`)}
        />
        <Select
          label="Material"
          error={errors?.materialId?.message}
          options={[
            { value: '', label: 'Selecciona' },
            ...rateBook.materials.map((m) => ({ value: m.id, label: m.name })),
          ]}
          {...register(`lines.${index}.materialId`)}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <TextField
          label="Cantidad"
          type="number"
          error={errors?.quantity?.message}
          {...register(`lines.${index}.quantity`, number)}
        />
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
      <FinishesField
        control={control}
        index={index}
        finishes={rateBook.charges.filter((c) => c.isOptional)}
      />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="accent-brand-500"
          {...register(`lines.${index}.isManual`)}
        />
        Ingresar consumo facturable manualmente (merma incluida)
      </label>
      {isManual && (
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField
            label="Consumo facturable (m²)"
            type="number"
            step="0.0001"
            error={errors?.manualSquareMeters?.message}
            {...register(`lines.${index}.manualSquareMeters`, number)}
          />
          <TextField
            label="Motivo"
            error={errors?.manualReason?.message}
            {...register(`lines.${index}.manualReason`)}
          />
        </div>
      )}
    </div>
  )
}
