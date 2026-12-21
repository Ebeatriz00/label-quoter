import type { Customer } from '../customers/api'

export type QuoteStatus = 'Draft' | 'Issued'
export type PricingMode = 'Markup' | 'Margin' | 'Manual'

export type DraftLine = {
  description: string
  materialId: string
  quantity: number
  widthMm: number
  heightMm: number
  optionalChargeIds: string[]
  manualSquareMeters: number | null
  manualReason: string | null
}

export type ChargeAmount = { chargeId: string; name: string; amount: number }

export type LineResult = {
  description: string
  materialName: string
  quantity: number
  netSquareMeters: number
  billableSquareMeters: number
  isManualConsumption: boolean
  price: number
  unitPrice: number
  materialCost: number | null
  charges: ChargeAmount[] | null
  cost: number | null
}

export type Calculation = {
  lines: LineResult[]
  quoteCharges: ChargeAmount[] | null
  cost: number | null
  price: number
  discount: number
  netPrice: number
  taxPercent: number
  tax: number
  total: number
  markupPercent: number | null
  marginPercent: number | null
}

export type PricingTerms = { mode: PricingMode; value: number; discountPercent: number }

export type QuoteDetail = {
  id: string
  code: string
  status: QuoteStatus
  customer: Customer
  terms: PricingTerms
  lines: DraftLine[]
  calculation: Calculation
  versions: Array<{ number: number; total: number; issuedAt: string }>
  canIssue: boolean
  canSeeCosts: boolean
}

export type QuoteSummary = {
  id: string
  code: string
  customerName: string
  status: QuoteStatus
  versions: number
  lastIssuedTotal: number | null
  updatedAt: string
}

export type SaveDraftInput = PricingTerms & { lines: DraftLine[] }
