import { formatMoney } from '../../../shared/format/format'
import type { PriceSegment } from '../composition'

const colors: Record<PriceSegment['key'], string> = {
  material: 'bg-[#0086b3]',
  process: 'bg-[#c4006a]',
  margin: 'bg-[#a87b00]',
  tax: 'bg-[#7a4fc0]',
}

export function CompositionBar({ segments }: { segments: PriceSegment[] }) {
  return (
    <div className="min-w-0 flex-1">
      <div aria-hidden className="flex h-3 gap-0.5 overflow-hidden rounded">
        {segments.map(({ key, label, amount }) => (
          <div
            key={key}
            title={`${label}: ${formatMoney(amount)}`}
            style={{ flexGrow: amount }}
            className={`basis-0 transition-[flex-grow] duration-500 ${colors[key]}`}
          />
        ))}
      </div>
      <dl className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs">
        {segments.map(({ key, label, amount }) => (
          <div key={key} className="flex items-center gap-1.5">
            <dt className="flex items-center gap-1.5 text-muted">
              <span aria-hidden className={`size-2.5 rounded-sm ${colors[key]}`} />
              {label}
            </dt>
            <dd className="font-semibold tabular-nums">{formatMoney(amount)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
