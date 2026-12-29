import type { QuoteStatus, QuoteSummary } from './types'

export type StatusFilter = QuoteStatus | 'All'

export const searchQuotes = (quotes: QuoteSummary[], text: string) => {
  const term = text.trim().toLowerCase()
  return quotes.filter((quote) =>
    `${quote.code} ${quote.customerName}`.toLowerCase().includes(term),
  )
}

export const byStatus = (quotes: QuoteSummary[], status: StatusFilter) =>
  status === 'All' ? quotes : quotes.filter((quote) => quote.status === status)
