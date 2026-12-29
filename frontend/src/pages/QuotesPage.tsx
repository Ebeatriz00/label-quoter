import { Plus } from 'lucide-react'
import { useState } from 'react'
import { NewQuoteForm } from '../features/quotes/components/NewQuoteForm'
import { QuotesBrowser } from '../features/quotes/components/QuotesBrowser'
import { byStatus, searchQuotes, type StatusFilter } from '../features/quotes/filterQuotes'
import { issuedSummary } from '../features/quotes/labels'
import { useQuotes } from '../features/quotes/hooks'
import { Button } from '../shared/ui/Button'
import { Modal } from '../shared/ui/Modal'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'
import { SegmentedFilter } from '../shared/ui/SegmentedFilter'
import { TextField } from '../shared/ui/TextField'

const filters: Array<{ value: StatusFilter; label: string }> = [
  { value: 'All', label: 'Todas' },
  { value: 'Draft', label: 'Borradores' },
  { value: 'Issued', label: 'Emitidas' },
]

export function QuotesPage() {
  const [status, setStatus] = useState<StatusFilter>('All')
  const [search, setSearch] = useState('')
  const [creating, setCreating] = useState(false)
  const quotes = useQuotes()
  const matches = searchQuotes(quotes.data ?? [], search)

  return (
    <>
      <PageHeader
        title="Cotizaciones"
        description={quotes.data && issuedSummary(quotes.data)}
        actions={
          <Button onClick={() => setCreating(true)}>
            <Plus className="size-4" aria-hidden />
            Nueva cotización
          </Button>
        }
      />
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <TextField
          label="Buscar"
          type="search"
          placeholder="Código o cliente"
          className="w-full sm:w-72"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <SegmentedFilter
          label="Estado"
          value={status}
          onChange={setStatus}
          options={filters.map((filter) => ({
            ...filter,
            count: byStatus(matches, filter.value).length,
          }))}
        />
      </div>
      <QueryState query={quotes}>
        {() => <QuotesBrowser quotes={byStatus(matches, status)} />}
      </QueryState>
      <Modal open={creating} title="Nueva cotización" onClose={() => setCreating(false)}>
        <NewQuoteForm onCancel={() => setCreating(false)} />
      </Modal>
    </>
  )
}
