import { Plus, UserSearch } from 'lucide-react'
import { useDeferredValue, useState } from 'react'
import { useSearchParams } from 'react-router'
import { CustomerForm } from '../features/customers/CustomerForm'
import { useCustomers } from '../features/customers/hooks'
import { Button } from '../shared/ui/Button'
import { EmptyState } from '../shared/ui/EmptyState'
import { Modal } from '../shared/ui/Modal'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'
import { Table } from '../shared/ui/Table'
import { TextField } from '../shared/ui/TextField'

export function CustomersPage() {
  const [params, setParams] = useSearchParams()
  const search = params.get('search') ?? ''
  const [creating, setCreating] = useState(false)
  const customers = useCustomers(useDeferredValue(search))
  const create = () => setCreating(true)

  return (
    <>
      <PageHeader
        title="Clientes"
        description="Las empresas a las que puedes cotizar."
        actions={
          <Button onClick={create}>
            <Plus className="size-4" aria-hidden />
            Nuevo cliente
          </Button>
        }
      />
      <TextField
        label="Buscar"
        type="search"
        placeholder="Razón social o RUC"
        value={search}
        onChange={(e) =>
          setParams(e.target.value ? { search: e.target.value } : {}, { replace: true })
        }
        className="mb-4 w-full sm:w-72"
      />
      <QueryState query={customers}>
        {(data) => (
          <Table
            caption="Clientes"
            rows={data}
            rowKey={(c) => c.id}
            empty={
              <EmptyState
                icon={UserSearch}
                title="No encontramos ese cliente"
                description="Revisa el RUC o regístralo para poder cotizarle."
                action={
                  <Button variant="secondary" onClick={create}>
                    Nuevo cliente
                  </Button>
                }
              />
            }
            columns={[
              { header: 'Razón social', cell: (c) => <strong>{c.name}</strong> },
              { header: 'RUC', cell: (c) => c.taxId },
              { header: 'Correo', cell: (c) => c.email ?? '—' },
            ]}
          />
        )}
      </QueryState>
      <Modal
        open={creating}
        title="Nuevo cliente"
        placement="side"
        onClose={() => setCreating(false)}
      >
        <CustomerForm onDone={() => setCreating(false)} />
      </Modal>
    </>
  )
}
