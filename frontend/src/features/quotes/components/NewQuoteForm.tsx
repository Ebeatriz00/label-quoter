import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { Select } from '../../../shared/ui/Select'
import { useCustomers } from '../../customers/hooks'
import { useCreateQuote } from '../hooks'

export function NewQuoteForm({ onCancel }: { onCancel: () => void }) {
  const customers = useCustomers()
  const create = useCreateQuote()
  const navigate = useNavigate()
  const [customerId, setCustomerId] = useState('')

  const options = [
    { value: '', label: 'Selecciona un cliente' },
    ...(customers.data ?? []).map((c) => ({ value: c.id, label: `${c.name} · ${c.taxId}` })),
  ]

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        create.mutate(customerId, { onSuccess: (quote) => navigate(`/quotes/${quote.id}`) })
      }}
    >
      <Select
        label="Cliente"
        value={customerId}
        onChange={(e) => setCustomerId(e.target.value)}
        options={options}
      />
      {create.error && <Alert>{create.error.message}</Alert>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={!customerId} loading={create.isPending}>
          Crear borrador
        </Button>
      </div>
    </form>
  )
}
