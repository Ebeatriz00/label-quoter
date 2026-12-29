import { expect, it } from 'vitest'
import { priceComposition } from './composition'
import type { Calculation, LineResult } from './types'

const calculation = (changes: Partial<Calculation> = {}): Calculation => ({
  lines: [{ materialCost: 40 } as LineResult],
  quoteCharges: [],
  cost: 70,
  price: 110,
  discount: 10,
  netPrice: 100,
  taxPercent: 18,
  tax: 18,
  total: 118,
  markupPercent: null,
  marginPercent: null,
  ...changes,
})

it('splits the total into parts that add up to it', () => {
  const parts = priceComposition(calculation())!

  expect(parts.map((part) => part.amount)).toEqual([40, 30, 30, 18])
  expect(parts.reduce((sum, part) => sum + part.amount, 0)).toBe(118)
})

it('has no composition when costs are hidden or the sale loses money', () => {
  expect(priceComposition(calculation({ cost: null }))).toBeNull()
  expect(priceComposition(calculation({ cost: 130 }))).toBeNull()
})
