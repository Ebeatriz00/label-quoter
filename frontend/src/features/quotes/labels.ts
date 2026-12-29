import { formatMoney } from '../../shared/format/format'
import type { PricingMode, QuoteStatus, QuoteSummary } from './types'

export const statusLabels: Record<QuoteStatus, string> = {
  Draft: 'Borrador',
  Issued: 'Emitida',
}

export const pricingModeLabels: Record<PricingMode, string> = {
  Markup: 'Recargo sobre costo (%)',
  Margin: 'Margen sobre venta (%)',
  Manual: 'Precio manual (S/)',
}

export const issuedSummary = (quotes: QuoteSummary[]) => {
  const drafts = quotes.filter((quote) => quote.status === 'Draft').length
  const issued = quotes.reduce((sum, quote) => sum + (quote.lastIssuedTotal ?? 0), 0)
  return `${formatMoney(issued)} emitidos y ${drafts} ${drafts === 1 ? 'borrador' : 'borradores'} por cerrar.`
}
