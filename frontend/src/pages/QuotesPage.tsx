import { useState } from 'react'
import { NewQuoteForm } from '../features/quotes/components/NewQuoteForm'
import { QuotesTable } from '../features/quotes/components/QuotesTable'
import { useQuotes } from '../features/quotes/hooks'
import { statusLabels } from '../features/quotes/labels'
import type { QuoteStatus } from '../features/quotes/types'
import { Button } from '../shared/ui/Button'
import { cn } from '../shared/ui/cn'
import { Modal } from '../shared/ui/Modal'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

const filters: Array<{ value?: QuoteStatus; label: string }> = [
  { label: 'Todas' },
  { value: 'Draft', label: statusLabels.Draft },
  { value: 'Issued', label: statusLabels.Issued },
]

export function QuotesPage() {
  const [status, setStatus] = useState<QuoteStatus>()
  const [creating, setCreating] = useState(false)
  const quotes = useQuotes(status)

  return (
    <>
      <PageHeader
        title="Cotizaciones"
        description="Borradores editables y versiones emitidas inmutables."
        actions={<Button onClick={() => setCreating(true)}>Nueva cotización</Button>}
      />
      <div className="mb-4 flex gap-2" role="tablist">
        {filters.map((filter) => (
          <button
            key={filter.label}
            role="tab"
            aria-selected={status === filter.value}
            onClick={() => setStatus(filter.value)}
            className={cn(
              'rounded-full px-3 py-1 text-sm',
              status === filter.value
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 ring-1 ring-slate-200',
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <QueryState query={quotes}>{(data) => <QuotesTable quotes={data} />}</QueryState>
      <Modal open={creating} title="Nueva cotización" onClose={() => setCreating(false)}>
        <NewQuoteForm onCancel={() => setCreating(false)} />
      </Modal>
    </>
  )
}
