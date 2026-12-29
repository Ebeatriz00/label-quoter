import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { customersApi } from './api'

export const useCustomers = (search = '') =>
  useQuery({ queryKey: ['customers', search], queryFn: () => customersApi.list(search) })

export const useCreateCustomer = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: customersApi.create,
    meta: { success: 'Cliente guardado' },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['customers'] }),
  })
}
