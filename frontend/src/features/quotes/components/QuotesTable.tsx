import { useNavigate } from 'react-router'
import { formatDate, formatMoney } from '../../../shared/format/format'
import { Table } from '../../../shared/ui/Table'
import type { QuoteSummary } from '../types'
import { StatusBadge } from './StatusBadge'

export function QuotesTable({ quotes }: { quotes: QuoteSummary[] }) {
  const navigate = useNavigate()

  return (
    <Table
      rows={quotes}
      rowKey={(q) => q.id}
      onRowClick={(q) => navigate(`/quotes/${q.id}`)}
      empty="No hay cotizaciones"
      columns={[
        { header: 'Código', cell: (q) => <span className="font-medium">{q.code}</span> },
        { header: 'Cliente', cell: (q) => q.customerName },
        { header: 'Estado', cell: (q) => <StatusBadge status={q.status} /> },
        { header: 'Versiones', align: 'right', cell: (q) => q.versions },
        {
          header: 'Último total emitido',
          align: 'right',
          cell: (q) => (q.lastIssuedTotal === null ? '—' : formatMoney(q.lastIssuedTotal)),
        },
        { header: 'Actualizada', cell: (q) => formatDate(q.updatedAt) },
      ]}
    />
  )
}
