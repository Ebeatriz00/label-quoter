import { Controller, type Control } from 'react-hook-form'
import type { ChargeOption } from '../../rate-book/api'
import type { DraftValues } from '../draftForm'

type FinishesFieldProps = {
  control: Control<DraftValues>
  index: number
  finishes: ChargeOption[]
}

export function FinishesField({ control, index, finishes }: FinishesFieldProps) {
  return (
    <Controller
      control={control}
      name={`lines.${index}.optionalChargeIds`}
      render={({ field }) => (
        <fieldset className="flex flex-wrap gap-x-4 gap-y-2">
          <legend className="mb-1 text-sm font-medium text-slate-700">Acabados</legend>
          {finishes.map((finish) => (
            <label key={finish.id} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="accent-brand-500"
                checked={field.value.includes(finish.id)}
                onChange={(e) =>
                  field.onChange(
                    e.target.checked
                      ? [...field.value, finish.id]
                      : field.value.filter((id) => id !== finish.id),
                  )
                }
              />
              {finish.name}
            </label>
          ))}
        </fieldset>
      )}
    />
  )
}
