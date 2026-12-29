import { Badge } from '../../../shared/ui/Badge'
import { statusLabels } from '../labels'
import type { QuoteStatus } from '../types'

export function StatusBadge({ status }: { status: QuoteStatus }) {
  return <Badge tone={status === 'Issued' ? 'success' : 'warning'}>{statusLabels[status]}</Badge>
}
