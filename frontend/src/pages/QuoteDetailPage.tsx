import { Link, useParams } from 'react-router'
import { CalculationSummary } from '../features/quotes/components/CalculationSummary'
import { CostBreakdown } from '../features/quotes/components/CostBreakdown'
import { DraftForm } from '../features/quotes/components/DraftForm'
import { LinePrices } from '../features/quotes/components/LinePrices'
import { QuoteActions } from '../features/quotes/components/QuoteActions'
import { StatusBadge } from '../features/quotes/components/StatusBadge'
import { VersionsList } from '../features/quotes/components/VersionsList'
import { useQuote } from '../features/quotes/hooks'
import { useRateBook } from '../features/rate-book/api'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function QuoteDetailPage() {
  const { id = '' } = useParams()
  const quote = useQuote(id)
  const rateBook = useRateBook()

  return (
    <QueryState query={quote}>
      {(data) => (
        <>
          <Link to="/quotes" className="text-sm text-brand-600 hover:underline">
            ← Cotizaciones
          </Link>
          <PageHeader
            title={data.code}
            description={`${data.customer.name} · RUC ${data.customer.taxId}`}
            actions={<QuoteActions quote={data} />}
          />
          <div className="mb-6">
            <StatusBadge status={data.status} />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-6 lg:col-span-2">
              <QueryState query={rateBook}>
                {(rates) => (
                  <DraftForm
                    key={`${data.status}-${data.versions.length}`}
                    quote={data}
                    rateBook={rates}
                  />
                )}
              </QueryState>
              {data.calculation.lines.length > 0 && <LinePrices lines={data.calculation.lines} />}
              {data.canSeeCosts && data.calculation.lines.length > 0 && (
                <CostBreakdown calculation={data.calculation} />
              )}
            </div>
            <div className="flex flex-col gap-6">
              <CalculationSummary calculation={data.calculation} />
              <VersionsList quote={data} />
            </div>
          </div>
        </>
      )}
    </QueryState>
  )
}
