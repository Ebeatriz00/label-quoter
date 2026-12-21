import { useFormContext, useWatch } from 'react-hook-form'
import { Select } from '../../../shared/ui/Select'
import { TextField } from '../../../shared/ui/TextField'
import { toNumber, type DraftValues } from '../draftForm'
import { pricingModeLabels } from '../labels'
import type { PricingMode } from '../types'

const modes = Object.keys(pricingModeLabels) as PricingMode[]

export function PricingFields() {
  const { register, control, formState } = useFormContext<DraftValues>()
  const mode = useWatch({ control, name: 'mode' })

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Select
        label="Método de precio"
        options={modes.map((m) => ({
          value: m,
          label: pricingModeLabels[m].replace(/ \(.*\)/, ''),
        }))}
        {...register('mode')}
      />
      <TextField
        label={pricingModeLabels[mode]}
        type="number"
        step="0.01"
        error={formState.errors.value?.message}
        {...register('value', { setValueAs: toNumber })}
      />
      <TextField
        label="Descuento comercial (%)"
        type="number"
        step="0.01"
        error={formState.errors.discountPercent?.message}
        {...register('discountPercent', { setValueAs: toNumber })}
      />
    </div>
  )
}
