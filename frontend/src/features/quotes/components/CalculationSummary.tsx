import { formatMoney, formatPercent } from '../../../shared/format/format'
import { Card } from '../../../shared/ui/Card'
import { Stat } from '../../../shared/ui/Stat'
import type { Calculation } from '../types'

export function CalculationSummary({ calculation }: { calculation: Calculation }) {
  return (
    <Card>
      <h2 className="mb-2 font-semibold">Resumen</h2>
      <dl className="divide-y divide-slate-100">
        <div className="pb-2">
          <Stat label="Subtotal" value={formatMoney(calculation.price)} />
          <Stat label="Descuento" value={`− ${formatMoney(calculation.discount)}`} />
          <Stat label="Valor de venta" value={formatMoney(calculation.netPrice)} />
          <Stat label={`IGV (${calculation.taxPercent} %)`} value={formatMoney(calculation.tax)} />
        </div>
        <div className="pt-2">
          <Stat label="Total" value={formatMoney(calculation.total)} strong />
        </div>
        {calculation.cost !== null && (
          <div className="mt-2 pt-2">
            <Stat label="Costo total" value={formatMoney(calculation.cost)} />
            <Stat
              label="Recargo sobre costo"
              value={formatPercent(calculation.markupPercent ?? 0)}
            />
            <Stat
              label="Margen sobre venta"
              value={formatPercent(calculation.marginPercent ?? 0)}
            />
          </div>
        )}
      </dl>
    </Card>
  )
}
