import { Building2, FileText } from 'lucide-react'
import { useCustomers } from '../features/customers/hooks'
import { useQuotes } from '../features/quotes/hooks'
import { statusLabels } from '../features/quotes/labels'
import type { Command } from '../shared/command/filterCommands'

export function useCommands(): Command[] {
  const quotes = useQuotes()
  const customers = useCustomers()

  return [
    ...(quotes.data ?? []).map((quote) => ({
      id: quote.id,
      label: quote.customerName,
      hint: `${quote.code}, ${statusLabels[quote.status].toLowerCase()}`,
      icon: FileText,
      to: `/quotes/${quote.id}`,
    })),
    ...(customers.data ?? []).map((customer) => ({
      id: customer.id,
      label: customer.name,
      hint: `Cliente, RUC ${customer.taxId}`,
      icon: Building2,
      to: `/customers?search=${customer.taxId}`,
    })),
  ]
}
