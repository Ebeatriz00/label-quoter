import { formatMoney } from '../../../shared/format/format'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { Modal } from '../../../shared/ui/Modal'
import { useIssueQuote } from '../hooks'
import type { QuoteDetail } from '../types'

type IssueDialogProps = { quote: QuoteDetail; open: boolean; onClose: () => void }

export function IssueDialog({ quote, open, onClose }: IssueDialogProps) {
  const issue = useIssueQuote(quote.id)
  const version = quote.versions.length + 1

  return (
    <Modal open={open} title={`Emitir versión ${version}`} onClose={onClose}>
      <p className="text-sm text-muted">
        Se emitirá a {quote.customer.name} por{' '}
        <strong className="text-ink">{formatMoney(quote.calculation.total)}</strong>. Una versión
        emitida no se puede modificar; para cambiarla tendrás que crear una revisión.
      </p>
      {issue.error && (
        <div className="mt-4">
          <Alert>{issue.error.message}</Alert>
        </div>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button
          loading={issue.isPending}
          onClick={() => issue.mutate(undefined, { onSuccess: onClose })}
        >
          Emitir versión {version}
        </Button>
      </div>
    </Modal>
  )
}
