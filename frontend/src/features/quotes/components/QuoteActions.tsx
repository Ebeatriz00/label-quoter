import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { useIssueQuote, useReviseQuote } from '../hooks'
import type { QuoteDetail } from '../types'

export function QuoteActions({ quote }: { quote: QuoteDetail }) {
  const issue = useIssueQuote(quote.id)
  const revise = useReviseQuote(quote.id)
  const error = issue.error ?? revise.error

  return (
    <div className="flex flex-col items-end gap-2">
      <div className="flex gap-2">
        {quote.status === 'Issued' && (
          <Button
            variant="secondary"
            loading={revise.isPending}
            onClick={() => revise.mutate(undefined)}
          >
            Crear revisión
          </Button>
        )}
        {quote.canIssue && quote.lines.length > 0 && (
          <Button loading={issue.isPending} onClick={() => issue.mutate(undefined)}>
            Emitir versión {quote.versions.length + 1}
          </Button>
        )}
      </div>
      {quote.status === 'Draft' && !quote.canIssue && (
        <p className="text-xs text-slate-500">Solo un aprobador puede emitir.</p>
      )}
      {error && <Alert>{error.message}</Alert>}
    </div>
  )
}
