import { formatMoney, formatNumber } from '../../../shared/format/format'
import { Table } from '../../../shared/ui/Table'
import type { LineResult } from '../types'

export function LinePrices({ lines }: { lines: LineResult[] }) {
  return (
    <Table
      caption="Precio por etiqueta"
      rows={lines}
      rowKey={(l) => `${lines.indexOf(l)}`}
      columns={[
        { header: 'Etiqueta', cell: (l) => l.description },
        { header: 'Material', cell: (l) => l.materialName },
        { header: 'm² netos', align: 'right', cell: (l) => formatNumber(l.netSquareMeters) },
        {
          header: 'm² facturables',
          align: 'right',
          cell: (l) => formatNumber(l.billableSquareMeters),
        },
        { header: 'Cantidad', align: 'right', cell: (l) => formatNumber(l.quantity) },
        { header: 'P. unitario', align: 'right', cell: (l) => `S/ ${formatNumber(l.unitPrice)}` },
        { header: 'Importe', align: 'right', cell: (l) => formatMoney(l.price) },
      ]}
    />
  )
}
