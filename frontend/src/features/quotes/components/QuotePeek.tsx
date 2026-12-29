import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { formatMoney } from '../../../shared/format/format'
import { QueryState } from '../../../shared/ui/QueryState'
import { Skeleton } from '../../../shared/ui/Skeleton'
import type { RateBook } from '../../rate-book/api'
import { useRateBook } from '../../rate-book/api'
import { useQuote } from '../hooks'
import { toDesign } from '../label/toDesign'
import { EmptyMat } from '../studio/EmptyMat'
import { LabelCanvas } from '../studio/LabelCanvas'
import { LabelTabs } from '../studio/LabelTabs'
import type { QuoteDetail } from '../types'

function PeekContent({ quote, rateBook }: { quote: QuoteDetail; rateBook: RateBook }) {
  const [active, setActive] = useState(0)
  const designs = quote.lines.map((line) => toDesign(line, quote.customer.name, rateBook))
  const design = designs[active]

  return (
    <div className="flex h-full flex-col">
      {design ? (
        <LabelCanvas
          design={design}
          gapMm={rateBook.waste?.gapMm ?? 0}
          className="min-h-80 flex-1"
        />
      ) : (
        <EmptyMat>Esta cotización todavía no tiene etiquetas.</EmptyMat>
      )}
      {designs.length > 1 && <LabelTabs designs={designs} active={active} onSelect={setActive} />}
      <div className="flex items-center justify-between gap-4 p-5">
        <div>
          <p className="text-xs text-muted">Total con IGV</p>
          <p className="text-3xl font-extrabold tracking-tight tabular-nums">
            {formatMoney(quote.calculation.total)}
          </p>
        </div>
        <Link
          to={`/quotes/${quote.id}`}
          className="inline-flex min-h-11 items-center gap-2 rounded-control bg-ink px-5 text-sm font-semibold text-white hover:bg-accent-600"
        >
          Abrir {quote.code}
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  )
}

export function QuotePeek({ id }: { id: string }) {
  const quote = useQuote(id)
  const rateBook = useRateBook()
  const skeleton = <Skeleton className="h-full min-h-96" />

  return (
    <QueryState query={rateBook} skeleton={skeleton}>
      {(rates) => (
        <QueryState query={quote} skeleton={skeleton}>
          {(data) => <PeekContent key={data.id} quote={data} rateBook={rates} />}
        </QueryState>
      )}
    </QueryState>
  )
}
