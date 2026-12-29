import { Droplets, Flame, Layers, Scissors, Sparkles } from 'lucide-react'
import { useController, useFormContext } from 'react-hook-form'
import type { ChargeOption } from '../../rate-book/api'
import type { DraftValues } from '../draftForm'
import { finishesOf } from '../label/substrate'

const iconFor = (name: string) => {
  const { gloss, varnish, foil, dieCut } = finishesOf([name])
  if (gloss) return Layers
  if (varnish) return Droplets
  if (foil) return Flame
  return dieCut ? Scissors : Sparkles
}

const toggle = (ids: string[], id: string) =>
  ids.includes(id) ? ids.filter((current) => current !== id) : [...ids, id]

export function FinishPicker({ index, finishes }: { index: number; finishes: ChargeOption[] }) {
  const { control } = useFormContext<DraftValues>()
  const { field } = useController({ control, name: `lines.${index}.optionalChargeIds` })

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">Acabados</legend>
      <div className="grid grid-cols-2 gap-2">
        {finishes.map((finish) => {
          const Icon = iconFor(finish.name)
          return (
            <label
              key={finish.id}
              className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-control border border-line px-3 text-xs font-medium transition-colors hover:border-accent-600 has-checked:border-ink has-checked:bg-ink has-checked:text-white has-disabled:cursor-default has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-600"
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={field.value.includes(finish.id)}
                onChange={() => field.onChange(toggle(field.value, finish.id))}
              />
              <Icon className="size-4 shrink-0" aria-hidden />
              {finish.name}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
