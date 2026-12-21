import { formatMoney, formatNumber } from '../../shared/format/format'
import { Badge } from '../../shared/ui/Badge'
import { Card } from '../../shared/ui/Card'
import { Stat } from '../../shared/ui/Stat'
import { Table } from '../../shared/ui/Table'
import type { ChargeOption, RateBook } from './api'
import { chargeMethodLabels, isPercentMethod } from './labels'

const chargeAmount = (charge: ChargeOption) =>
  charge.amount === null
    ? '—'
    : isPercentMethod(charge.method)
      ? `${formatNumber(charge.amount)} %`
      : formatMoney(charge.amount)

export function RateBookTables({ rateBook }: { rateBook: RateBook }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="flex flex-col gap-6 lg:col-span-2">
        <Table
          rows={rateBook.materials}
          rowKey={(m) => m.id}
          columns={[
            { header: 'Material', cell: (m) => m.name },
            { header: 'Categoría', cell: (m) => m.category },
            {
              header: 'Costo m²',
              align: 'right',
              cell: (m) =>
                m.costPerSquareMeter === null ? '—' : formatMoney(m.costPerSquareMeter),
            },
          ]}
        />
        <Table
          rows={rateBook.charges}
          rowKey={(c) => c.id}
          columns={[
            { header: 'Cargo', cell: (c) => c.name },
            { header: 'Alcance', cell: (c) => (c.scope === 'Line' ? 'Línea' : 'Cotización') },
            { header: 'Método', cell: (c) => chargeMethodLabels[c.method] },
            {
              header: 'Tipo',
              cell: (c) => (
                <Badge tone={c.isOptional ? 'info' : 'neutral'}>
                  {c.isOptional ? 'Acabado opcional' : 'Obligatorio'}
                </Badge>
              ),
            },
            { header: 'Tarifa', align: 'right', cell: chargeAmount },
            {
              header: 'Mínimo',
              align: 'right',
              cell: (c) => (c.minimum ? formatMoney(c.minimum) : '—'),
            },
          ]}
        />
      </div>
      {rateBook.waste && (
        <Card className="h-fit">
          <h2 className="mb-2 font-semibold">Política de merma</h2>
          <dl>
            <Stat
              label="Separación entre etiquetas"
              value={`${formatNumber(rateBook.waste.gapMm)} mm`}
            />
            <Stat
              label="Merma fija"
              value={`${formatNumber(rateBook.waste.fixedSquareMeters)} m²`}
            />
            <Stat label="Merma porcentual" value={`${formatNumber(rateBook.waste.percent)} %`} />
            <Stat
              label="Consumo mínimo"
              value={`${formatNumber(rateBook.waste.minimumSquareMeters)} m²`}
            />
            <Stat label="IGV" value={`${formatNumber(rateBook.taxPercent)} %`} />
          </dl>
        </Card>
      )}
    </div>
  )
}
