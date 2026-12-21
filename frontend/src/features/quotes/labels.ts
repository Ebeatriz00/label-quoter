import type { PricingMode, QuoteStatus } from './types'

export const statusLabels: Record<QuoteStatus, string> = {
  Draft: 'Borrador',
  Issued: 'Emitida',
}

export const pricingModeLabels: Record<PricingMode, string> = {
  Markup: 'Recargo sobre costo (%)',
  Margin: 'Margen sobre venta (%)',
  Manual: 'Precio manual (S/)',
}
