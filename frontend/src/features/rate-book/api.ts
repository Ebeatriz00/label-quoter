import { useQuery } from '@tanstack/react-query'
import { http } from '../../shared/api/http'

export type MaterialOption = {
  id: string
  name: string
  category: string
  costPerSquareMeter: number | null
}

export type ChargeOption = {
  id: string
  name: string
  scope: 'Line' | 'Quote'
  method: string
  isOptional: boolean
  amount: number | null
  minimum: number | null
}

export type RateBook = {
  name: string
  validFrom: string
  taxPercent: number
  waste: {
    gapMm: number
    fixedSquareMeters: number
    percent: number
    minimumSquareMeters: number
  } | null
  materials: MaterialOption[]
  charges: ChargeOption[]
}

export const useRateBook = () =>
  useQuery({
    queryKey: ['rate-book'],
    queryFn: () => http<RateBook>('/api/rate-books/active'),
    staleTime: 5 * 60_000,
  })
