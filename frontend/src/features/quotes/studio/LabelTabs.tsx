import { Plus } from 'lucide-react'
import { cn } from '../../../shared/ui/cn'
import { LabelThumb } from '../label/LabelThumb'
import type { LabelDesign } from '../label/types'

type LabelTabsProps = {
  designs: Array<LabelDesign | null>
  active: number
  onSelect: (index: number) => void
  onAdd?: () => void
}

const tile = 'grid h-16 w-20 shrink-0 place-items-center rounded-control p-2 outline-white'

export function LabelTabs({ designs, active, onSelect, onAdd }: LabelTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto bg-mat-dark p-3">
      {designs.map((design, index) => (
        <button
          key={index}
          type="button"
          aria-pressed={index === active}
          aria-label={`Etiqueta ${index + 1}: ${design?.title ?? 'medidas incompletas'}`}
          className={cn(
            tile,
            index === active ? 'bg-white/25 ring-2 ring-white ring-inset' : 'hover:bg-white/10',
          )}
          onClick={() => onSelect(index)}
        >
          {design ? (
            <LabelThumb design={design} className="max-h-12 max-w-16" />
          ) : (
            <span className="text-white">?</span>
          )}
        </button>
      ))}
      {onAdd && (
        <button
          type="button"
          className={cn(
            tile,
            'border border-dashed border-white/60 text-xs font-medium text-white hover:bg-white/10',
          )}
          onClick={onAdd}
        >
          <Plus className="size-4" aria-hidden />
          Agregar
        </button>
      )}
    </div>
  )
}
