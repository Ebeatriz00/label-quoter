import { useMutation } from '@tanstack/react-query'
import { Download } from 'lucide-react'
import { notify } from '../../../shared/feedback/toasts'
import { formatDate, formatMoney } from '../../../shared/format/format'
import { Button } from '../../../shared/ui/Button'
import { Card } from '../../../shared/ui/Card'
import { quotesApi } from '../api'
import type { QuoteDetail } from '../types'

export function VersionsList({ quote }: { quote: QuoteDetail }) {
  const download = useMutation({
    mutationFn: (version: number) => quotesApi.downloadPdf(quote.id, version),
    onError: (error) => notify.error(error.message),
  })

  return (
    <Card>
      <h2 className="text-lg font-bold">Versiones emitidas</h2>
      {quote.versions.length === 0 && (
        <p className="mt-2 text-sm text-muted">
          Al emitir, la versión queda aquí con su PDF y su precio ya no cambia.
        </p>
      )}
      <ul className="divide-y divide-line">
        {quote.versions.map((version) => (
          <li key={version.number} className="flex items-center justify-between gap-2 py-3 text-sm">
            <div>
              <p className="font-semibold tabular-nums">
                Versión {version.number}, {formatMoney(version.total)}
              </p>
              <p className="text-muted">{formatDate(version.issuedAt)}</p>
            </div>
            <Button
              type="button"
              variant="secondary"
              aria-label={`Descargar PDF de la versión ${version.number}`}
              loading={download.isPending && download.variables === version.number}
              onClick={() => download.mutate(version.number)}
            >
              <Download className="size-4" aria-hidden />
              PDF
            </Button>
          </li>
        ))}
      </ul>
    </Card>
  )
}
