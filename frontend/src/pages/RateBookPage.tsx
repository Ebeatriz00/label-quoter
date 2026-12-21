import { RateBookTables } from '../features/rate-book/RateBookTables'
import { useRateBook } from '../features/rate-book/api'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function RateBookPage() {
  const rateBook = useRateBook()

  return (
    <QueryState query={rateBook}>
      {(data) => (
        <>
          <PageHeader
            title={data.name}
            description={`Vigente desde ${data.validFrom}. Los costos solo son visibles para aprobadores.`}
          />
          <RateBookTables rateBook={data} />
        </>
      )}
    </QueryState>
  )
}
