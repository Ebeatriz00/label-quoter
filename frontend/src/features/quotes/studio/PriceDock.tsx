import type { ReactNode } from 'react'
import { formatMoney } from '../../../shared/format/format'
import { useAnimatedNumber } from '../../../shared/motion/useAnimatedNumber'
import { priceComposition } from '../composition'
import type { Calculation } from '../types'
import { CompositionBar } from './CompositionBar'

type PriceDockProps = { calculation: Calculation; status: ReactNode; action: ReactNode }

export function PriceDock({ calculation, status, action }: PriceDockProps) {
  const total = useAnimatedNumber(calculation.total)
  const segments = priceComposition(calculation)

  return (
    <div className="sticky bottom-16 z-10 -mx-4 flex items-center justify-between gap-6 border-t border-line bg-surface px-4 py-3 shadow-[0_-8px_24px_-16px_rgb(20_34_46/0.5)] lg:bottom-4 lg:mx-0 lg:rounded-panel lg:border lg:px-6 lg:py-4">
      <div className="shrink-0">
        <p className="flex items-center gap-3 text-xs text-muted">Total con IGV {status}</p>
        <p className="text-2xl font-extrabold tracking-tight tabular-nums lg:text-4xl">
          {formatMoney(total)}
        </p>
      </div>
      {segments && (
        <div className="hidden min-w-0 flex-1 lg:block">
          <CompositionBar segments={segments} />
        </div>
      )}
      {action}
    </div>
  )
}
