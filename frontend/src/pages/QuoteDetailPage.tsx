import { useParams } from 'react-router'
import { QuoteEditor } from '../features/quotes/components/QuoteEditor'
import { useQuote } from '../features/quotes/hooks'
import { useRateBook } from '../features/rate-book/api'
import { QueryState } from '../shared/ui/QueryState'

export function QuoteDetailPage() {
  const { id = '' } = useParams()
  const quote = useQuote(id)
  const rateBook = useRateBook()

  return (
    <QueryState query={quote}>
      {(data) => (
        <QueryState query={rateBook}>
          {(rates) => (
            <QuoteEditor
              key={`${data.id}-${data.status}-${data.versions.length}`}
              quote={data}
              rateBook={rates}
            />
          )}
        </QueryState>
      )}
    </QueryState>
  )
}
