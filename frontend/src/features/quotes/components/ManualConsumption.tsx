import { useFormContext, useWatch } from 'react-hook-form'
import { TextField } from '../../../shared/ui/TextField'
import { toNumber, type DraftValues } from '../draftForm'

export function ManualConsumption({ index }: { index: number }) {
  const { register, control, formState } = useFormContext<DraftValues>()
  const isManual = useWatch({ control, name: `lines.${index}.isManual` })
  const errors = formState.errors.lines?.[index]

  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="size-4 accent-accent-600"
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
            {...register(`lines.${index}.manualSquareMeters`, { setValueAs: toNumber })}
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
