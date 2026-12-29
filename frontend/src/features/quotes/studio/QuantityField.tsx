import { useFormContext, useWatch } from 'react-hook-form'
import { formatNumber } from '../../../shared/format/format'
import { cn } from '../../../shared/ui/cn'
import { TextField } from '../../../shared/ui/TextField'
import { toNumber, type DraftValues } from '../draftForm'

const PRESETS = [1000, 5000, 20000, 50000]

export function QuantityField({ index }: { index: number }) {
  const { register, setValue, formState } = useFormContext<DraftValues>()
  const quantity = useWatch<DraftValues>({ name: `lines.${index}.quantity` })

  return (
    <div>
      <TextField
        label="Cantidad"
        type="number"
        error={formState.errors.lines?.[index]?.quantity?.message}
        {...register(`lines.${index}.quantity`, { setValueAs: toNumber })}
      />
      <div className="mt-2 grid grid-cols-4 gap-1.5">
        {PRESETS.map((preset) => (
          <button
            key={preset}
            type="button"
            aria-pressed={quantity === preset}
            className={cn(
              'min-h-8 rounded border text-xs font-medium tabular-nums transition-colors',
              quantity === preset
                ? 'border-ink bg-ink text-white'
                : 'border-line text-muted enabled:hover:border-accent-600 enabled:hover:text-ink',
            )}
            onClick={() =>
              setValue(`lines.${index}.quantity`, preset, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          >
            {formatNumber(preset)}
          </button>
        ))}
      </div>
    </div>
  )
}
