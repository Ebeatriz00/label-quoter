import { useController, useFormContext } from 'react-hook-form'
import { formatMoney } from '../../../shared/format/format'
import { FieldError } from '../../../shared/ui/FieldError'
import type { MaterialOption } from '../../rate-book/api'
import type { DraftValues } from '../draftForm'
import { Swatch } from './Swatch'

type MaterialPickerProps = { index: number; materials: MaterialOption[] }

export function MaterialPicker({ index, materials }: MaterialPickerProps) {
  const { control } = useFormContext<DraftValues>()
  const { field, fieldState } = useController({ control, name: `lines.${index}.materialId` })

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">Material</legend>
      <div className="grid grid-cols-2 gap-2">
        {materials.map((material) => (
          <label
            key={material.id}
            className="flex cursor-pointer items-center gap-2.5 rounded-control border border-line p-2 text-xs leading-tight transition-colors hover:border-accent-600 has-checked:border-accent-600 has-checked:bg-accent-50 has-checked:ring-1 has-checked:ring-accent-600 has-disabled:cursor-default has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-600"
          >
            <input
              type="radio"
              className="sr-only"
              name={field.name}
              value={material.id}
              checked={field.value === material.id}
              onChange={() => field.onChange(material.id)}
            />
            <Swatch material={material.name} className="size-9 shrink-0" />
            <span>
              <span className="block font-medium">{material.name}</span>
              {material.costPerSquareMeter !== null && (
                <span className="text-muted">{formatMoney(material.costPerSquareMeter)} / m²</span>
              )}
            </span>
          </label>
        ))}
      </div>
      <FieldError id={`${field.name}-error`} error={fieldState.error?.message} />
    </fieldset>
  )
}
