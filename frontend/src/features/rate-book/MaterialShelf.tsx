import { formatMoney } from '../../shared/format/format'
import { LabelThumb } from '../quotes/label/LabelThumb'
import { finishesOf, substrateOf } from '../quotes/label/substrate'
import type { MaterialOption } from './api'

const sampleOf = ({ name, category }: MaterialOption) => ({
  title: name,
  owner: category,
  width: 90,
  height: 56,
  substrate: substrateOf(name),
  finishes: { ...finishesOf([]), gloss: /brillante/i.test(name) },
})

export function MaterialShelf({ materials }: { materials: MaterialOption[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
      {materials.map((material) => (
        <li
          key={material.id}
          className="overflow-hidden rounded-panel border border-line bg-surface"
        >
          <div className="grid place-items-center bg-mat p-5">
            <LabelThumb design={sampleOf(material)} className="w-full max-w-56 shadow-lg" />
          </div>
          <div className="p-4">
            <p className="font-bold">{material.name}</p>
            <p className="mt-1 flex flex-wrap justify-between gap-x-3 text-sm text-muted">
              {material.category}
              {material.costPerSquareMeter !== null && (
                <span className="font-semibold text-ink tabular-nums">
                  {formatMoney(material.costPerSquareMeter)} / m²
                </span>
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
