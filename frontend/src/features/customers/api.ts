import { http } from '../../shared/api/http'

export type Customer = {
  id: string
  name: string
  taxId: string
  email: string | null
}

export type CreateCustomerInput = Omit<Customer, 'id'>

export const customersApi = {
  list: (search = '') => http<Customer[]>(`/api/customers?search=${encodeURIComponent(search)}`),
  create: (input: CreateCustomerInput) =>
    http<Customer>('/api/customers', { method: 'POST', body: input }),
}
