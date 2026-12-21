import { formatMoney, formatNumber } from '../../../shared/format/format'
import { Card } from '../../../shared/ui/Card'
import { Stat } from '../../../shared/ui/Stat'
import type { Calculation } from '../types'

export function CostBreakdown({ calculation }: { calculation: Calculation }) {
  return (
    <Card>
      <h2 className="mb-4 font-semibold">Desglose de costos</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {calculation.lines.map((line, index) => (
          <dl key={index}>
            <dt className="mb-1 text-sm font-medium">{line.description}</dt>
            <Stat
              label={`Material ${formatNumber(line.billableSquareMeters)} m²${line.isManualConsumption ? ' (manual)' : ''}`}
              value={formatMoney(line.materialCost ?? 0)}
            />
            {line.charges?.map((charge) => (
              <Stat key={charge.chargeId} label={charge.name} value={formatMoney(charge.amount)} />
            ))}
            <Stat label="Costo de línea" value={formatMoney(line.cost ?? 0)} strong />
          </dl>
        ))}
        <dl>
          <dt className="mb-1 text-sm font-medium">Cargos de cotización</dt>
          {calculation.quoteCharges?.map((charge) => (
            <Stat key={charge.chargeId} label={charge.name} value={formatMoney(charge.amount)} />
          ))}
        </dl>
      </div>
    </Card>
  )
}
