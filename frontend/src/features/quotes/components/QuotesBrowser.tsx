import { SearchX } from 'lucide-react'
import { useDeferredValue, useState } from 'react'
import { useMediaQuery } from '../../../shared/motion/useMediaQuery'
import { EmptyState } from '../../../shared/ui/EmptyState'
import type { QuoteSummary } from '../types'
import { QuotePeek } from './QuotePeek'
import { QuoteRow } from './QuoteRow'

export function QuotesBrowser({ quotes }: { quotes: QuoteSummary[] }) {
  const [hovered, setHovered] = useState<string>()
  const isWide = useMediaQuery('(min-width: 64rem)')
  const previewed = quotes.find((quote) => quote.id === hovered) ?? quotes[0]
  const previewedId = useDeferredValue(previewed?.id)

  if (!previewed)
    return (
      <EmptyState
        icon={SearchX}
        title="Ninguna cotización coincide"
        description="Cambia el estado o busca por otro código o cliente."
      />
    )

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <ul className="divide-y divide-line overflow-hidden rounded-panel border border-line bg-surface">
        {quotes.map((quote) => (
          <QuoteRow
            key={quote.id}
            quote={quote}
            previewed={quote.id === previewed.id}
            onPreview={() => setHovered(quote.id)}
          />
        ))}
      </ul>
      {isWide && previewedId && (
        <section
          aria-label="Vista previa"
          className="sticky top-7 h-[34rem] overflow-hidden rounded-panel border border-line bg-surface"
        >
          <QuotePeek id={previewedId} />
        </section>
      )}
    </div>
  )
}
