import { formatMoney, formatNumber } from '../../../shared/format/format'
import { Card } from '../../../shared/ui/Card'
import { Stat } from '../../../shared/ui/Stat'
import type { Calculation, LineResult } from '../types'
import { CostGroup } from './CostGroup'

const materialLabel = (line: LineResult) =>
  `Material ${formatNumber(line.billableSquareMeters)} m²${line.isManualConsumption ? ' (manual)' : ''}`

export function CostBreakdown({ calculation }: { calculation: Calculation }) {
  return (
    <Card>
      <h2 className="mb-4 text-lg font-bold">Desglose de costos</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {calculation.lines.map((line, index) => (
          <CostGroup
            key={index}
            title={line.description}
            charges={line.charges}
            before={
              <Stat label={materialLabel(line)} value={formatMoney(line.materialCost ?? 0)} />
            }
            after={<Stat label="Costo de la etiqueta" value={formatMoney(line.cost ?? 0)} strong />}
          />
        ))}
        <CostGroup title="Cargos de cotización" charges={calculation.quoteCharges} />
      </div>
    </Card>
  )
}
