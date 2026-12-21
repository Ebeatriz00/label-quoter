import { useDeferredValue, useState } from 'react'
import { CustomerForm } from '../features/customers/CustomerForm'
import { useCustomers } from '../features/customers/hooks'
import { Button } from '../shared/ui/Button'
import { Modal } from '../shared/ui/Modal'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'
import { Table } from '../shared/ui/Table'
import { TextField } from '../shared/ui/TextField'

export function CustomersPage() {
  const [search, setSearch] = useState('')
  const [creating, setCreating] = useState(false)
  const customers = useCustomers(useDeferredValue(search))

  return (
    <>
      <PageHeader
        title="Clientes"
        actions={<Button onClick={() => setCreating(true)}>Nuevo cliente</Button>}
      />
      <TextField
        label="Buscar por razón social o RUC"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 max-w-sm"
      />
      <QueryState query={customers}>
        {(data) => (
          <Table
            rows={data}
            rowKey={(c) => c.id}
            columns={[
              { header: 'Razón social', cell: (c) => c.name },
              { header: 'RUC', cell: (c) => c.taxId },
              { header: 'Correo', cell: (c) => c.email ?? '—' },
            ]}
          />
        )}
      </QueryState>
      <Modal open={creating} title="Nuevo cliente" onClose={() => setCreating(false)}>
        <CustomerForm onDone={() => setCreating(false)} />
      </Modal>
    </>
  )
}
