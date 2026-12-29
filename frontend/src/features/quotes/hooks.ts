import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { quotesApi } from './api'
import type { QuoteDetail, SaveDraftInput } from './types'

const keys = {
  all: ['quotes'] as const,
  list: () => [...keys.all, 'list'] as const,
  detail: (id: string) => [...keys.all, 'detail', id] as const,
}

export const useQuotes = () => useQuery({ queryKey: keys.list(), queryFn: quotesApi.list })

export const useQuote = (id: string) =>
  useQuery({ queryKey: keys.detail(id), queryFn: () => quotesApi.get(id) })

export const useCreateQuote = () =>
  useMutation({ mutationFn: quotesApi.create, meta: { success: 'Borrador creado' } })

const useQuoteMutation = <TInput>(
  mutationFn: (input: TInput) => Promise<unknown>,
  success: string,
) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    meta: { success },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.all }),
  })
}

export const useSaveDraft = (id: string) => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: SaveDraftInput) => quotesApi.saveDraft(id, input),
    scope: { id: `draft-${id}` },
    onMutate: async ({ lines, ...terms }) => {
      await queryClient.cancelQueries({ queryKey: keys.detail(id) })
      queryClient.setQueryData<QuoteDetail>(
        keys.detail(id),
        (quote) => quote && { ...quote, lines, terms },
      )
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: keys.all }),
  })
}

export const useIssueQuote = (id: string) =>
  useQuoteMutation(() => quotesApi.issue(id), 'Versión emitida')

export const useReviseQuote = (id: string) =>
  useQuoteMutation(() => quotesApi.revise(id), 'Revisión creada, ya puedes editarla')
