import type { ReactNode } from 'react'
import { formatMoney } from '../../../shared/format/format'
import { Stat } from '../../../shared/ui/Stat'
import type { ChargeAmount } from '../types'

type CostGroupProps = {
  title: string
  charges: ChargeAmount[] | null
  before?: ReactNode
  after?: ReactNode
}

export function CostGroup({ title, charges, before, after }: CostGroupProps) {
  return (
    <div>
      <h3 className="mb-1 border-b border-line pb-2 text-sm font-semibold">{title}</h3>
      <dl>
        {before}
        {charges?.map((charge) => (
          <Stat key={charge.chargeId} label={charge.name} value={formatMoney(charge.amount)} />
        ))}
        {after}
      </dl>
    </div>
  )
}
