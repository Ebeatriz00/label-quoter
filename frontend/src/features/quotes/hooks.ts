import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { quotesApi } from './api'
import type { QuoteStatus, SaveDraftInput } from './types'

const keys = {
  all: ['quotes'] as const,
  list: (status?: QuoteStatus) => [...keys.all, 'list', status] as const,
  detail: (id: string) => [...keys.all, 'detail', id] as const,
}

export const useQuotes = (status?: QuoteStatus) =>
  useQuery({ queryKey: keys.list(status), queryFn: () => quotesApi.list(status) })

export const useQuote = (id: string) =>
  useQuery({ queryKey: keys.detail(id), queryFn: () => quotesApi.get(id) })

export const useCreateQuote = () => useMutation({ mutationFn: quotesApi.create })

const useQuoteMutation = <TInput>(mutationFn: (input: TInput) => Promise<unknown>) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.all }),
  })
}

export const useSaveDraft = (id: string) =>
  useQuoteMutation((input: SaveDraftInput) => quotesApi.saveDraft(id, input))

export const useIssueQuote = (id: string) => useQuoteMutation(() => quotesApi.issue(id))

export const useReviseQuote = (id: string) => useQuoteMutation(() => quotesApi.revise(id))
