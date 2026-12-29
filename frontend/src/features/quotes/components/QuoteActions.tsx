import { FilePen, Send } from 'lucide-react'
import { useState } from 'react'
import { notify } from '../../../shared/feedback/toasts'
import { Button } from '../../../shared/ui/Button'
import { useReviseQuote } from '../hooks'
import type { QuoteDetail } from '../types'
import { IssueDialog } from './IssueDialog'

export function QuoteActions({ quote, saved }: { quote: QuoteDetail; saved: boolean }) {
  const revise = useReviseQuote(quote.id)
  const [issuing, setIssuing] = useState(false)

  if (quote.status === 'Issued')
    return (
      <Button
        type="button"
        loading={revise.isPending}
        onClick={() =>
          revise.mutate(undefined, { onError: (error) => notify.error(error.message) })
        }
      >
        <FilePen className="size-4" aria-hidden />
        Crear revisión
      </Button>
    )

  if (!quote.canIssue)
    return <p className="max-w-36 text-right text-xs text-muted">La emite un aprobador</p>

  return (
    <>
      <Button
        type="button"
        disabled={!saved || quote.lines.length === 0}
        onClick={() => setIssuing(true)}
      >
        <Send className="size-4" aria-hidden />
        Emitir versión {quote.versions.length + 1}
      </Button>
      <IssueDialog quote={quote} open={issuing} onClose={() => setIssuing(false)} />
    </>
  )
}
