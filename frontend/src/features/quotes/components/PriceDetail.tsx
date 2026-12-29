import { formatMoney, formatPercent } from '../../../shared/format/format'
import { Card } from '../../../shared/ui/Card'
import { Stat } from '../../../shared/ui/Stat'
import type { Calculation } from '../types'

export function PriceDetail({ calculation }: { calculation: Calculation }) {
  return (
    <Card>
      <h2 className="mb-2 text-lg font-bold">Resumen</h2>
      <dl>
        <Stat label="Subtotal" value={formatMoney(calculation.price)} />
        <Stat label="Descuento" value={`− ${formatMoney(calculation.discount)}`} />
        <Stat label="Valor de venta" value={formatMoney(calculation.netPrice)} />
        <Stat label={`IGV (${calculation.taxPercent} %)`} value={formatMoney(calculation.tax)} />
        <Stat label="Total" value={formatMoney(calculation.total)} strong />
        {calculation.cost !== null && (
          <>
            <Stat label="Costo total" value={formatMoney(calculation.cost)} />
            <Stat
              label="Margen sobre venta"
              value={formatPercent(calculation.marginPercent ?? 0)}
              strong
            />
          </>
        )}
      </dl>
    </Card>
  )
}
