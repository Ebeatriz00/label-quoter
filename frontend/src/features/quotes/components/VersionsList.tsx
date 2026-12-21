import { useMutation } from '@tanstack/react-query'
import { formatDate, formatMoney } from '../../../shared/format/format'
import { Button } from '../../../shared/ui/Button'
import { Card } from '../../../shared/ui/Card'
import { quotesApi } from '../api'
import type { QuoteDetail } from '../types'

export function VersionsList({ quote }: { quote: QuoteDetail }) {
  const download = useMutation({
    mutationFn: (version: number) => quotesApi.downloadPdf(quote.id, version),
  })

  return (
    <Card>
      <h2 className="mb-2 font-semibold">Versiones emitidas</h2>
      {quote.versions.length === 0 && (
        <p className="text-sm text-slate-500">Aún no se emitió ninguna versión.</p>
      )}
      <ul className="divide-y divide-slate-100">
        {quote.versions.map((version) => (
          <li key={version.number} className="flex items-center justify-between gap-2 py-2 text-sm">
            <div>
              <p className="font-medium">
                v{version.number} · {formatMoney(version.total)}
              </p>
              <p className="text-xs text-slate-500">{formatDate(version.issuedAt)}</p>
            </div>
            <Button variant="secondary" onClick={() => download.mutate(version.number)}>
              PDF
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  )
}
