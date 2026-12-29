import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { formatDate, formatMoney } from '../../../shared/format/format'
import { cn } from '../../../shared/ui/cn'
import type { QuoteSummary } from '../types'
import { StatusBadge } from './StatusBadge'

type QuoteRowProps = { quote: QuoteSummary; previewed: boolean; onPreview: () => void }

export function QuoteRow({ quote, previewed, onPreview }: QuoteRowProps) {
  return (
    <li>
      <Link
        to={`/quotes/${quote.id}`}
        onPointerEnter={onPreview}
        onFocus={onPreview}
        className={cn(
          'flex items-center gap-4 border-l-4 px-4 py-4 -outline-offset-2 transition-colors',
          previewed ? 'border-accent-600 lg:bg-accent-50' : 'border-transparent',
        )}
      >
        <span className="min-w-0 flex-1">
          <span className="block truncate font-bold">{quote.customerName}</span>
          <span className="mt-0.5 block text-xs text-muted tabular-nums">
            {quote.code}, {formatDate(quote.updatedAt)}
          </span>
        </span>
        <span className="flex flex-col items-end gap-1">
          <StatusBadge status={quote.status} />
          <span className="text-sm font-semibold tabular-nums">
            {quote.lastIssuedTotal === null ? 'Sin emitir' : formatMoney(quote.lastIssuedTotal)}
          </span>
        </span>
        <ChevronRight className="size-5 text-muted" aria-hidden />
      </Link>
    </li>
  )
}
