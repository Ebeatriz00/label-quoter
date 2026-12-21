import { downloadFile, http } from '../../shared/api/http'
import type { QuoteDetail, QuoteStatus, QuoteSummary, SaveDraftInput } from './types'

export const quotesApi = {
  list: (status?: QuoteStatus) =>
    http<QuoteSummary[]>(`/api/quotes${status ? `?status=${status}` : ''}`),
  get: (id: string) => http<QuoteDetail>(`/api/quotes/${id}`),
  create: (customerId: string) =>
    http<{ id: string; code: string }>('/api/quotes', { method: 'POST', body: { customerId } }),
  saveDraft: (id: string, input: SaveDraftInput) =>
    http<void>(`/api/quotes/${id}/draft`, { method: 'PUT', body: input }),
  issue: (id: string) => http<void>(`/api/quotes/${id}/issue`, { method: 'POST' }),
  revise: (id: string) => http<void>(`/api/quotes/${id}/revise`, { method: 'POST' }),
  downloadPdf: (id: string, version: number) =>
    downloadFile(`/api/quotes/${id}/versions/${version}/pdf`),
}
