import type { Calculation } from './types'

export type PriceSegment = {
  key: 'material' | 'process' | 'margin' | 'tax'
  label: string
  amount: number
}

const sum = (amounts: number[]) => amounts.reduce((total, amount) => total + amount, 0)

export function priceComposition(calculation: Calculation): PriceSegment[] | null {
  if (calculation.cost === null || calculation.total === 0) return null

  const material = sum(calculation.lines.map((line) => line.materialCost ?? 0))
  const margin = calculation.netPrice - calculation.cost
  if (margin < 0) return null

  return [
    { key: 'material', label: 'Material', amount: material },
    { key: 'process', label: 'Procesos', amount: calculation.cost - material },
    { key: 'margin', label: 'Utilidad', amount: margin },
    { key: 'tax', label: 'IGV', amount: calculation.tax },
  ]
}
