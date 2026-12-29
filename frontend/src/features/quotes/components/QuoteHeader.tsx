import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import type { QuoteDetail } from '../types'
import { StatusBadge } from './StatusBadge'

export function QuoteHeader({ quote }: { quote: QuoteDetail }) {
  return (
    <header className="mb-5 flex items-center gap-4">
      <Link
        to="/quotes"
        aria-label="Volver a cotizaciones"
        className="grid size-11 shrink-0 place-items-center rounded-control border border-line bg-surface hover:border-accent-600"
      >
        <ArrowLeft className="size-5" aria-hidden />
      </Link>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h1 className="text-xl font-extrabold sm:text-2xl">{quote.customer.name}</h1>
          <StatusBadge status={quote.status} />
        </div>
        <p className="text-sm text-muted tabular-nums">
          {quote.code}, RUC {quote.customer.taxId}
        </p>
      </div>
    </header>
  )
}
