import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Alert } from '../../shared/ui/Alert'
import { Button } from '../../shared/ui/Button'
import { TextField } from '../../shared/ui/TextField'
import { useCreateCustomer } from './hooks'

const schema = z.object({
  name: z.string().trim().min(1, 'Ingresa la razón social').max(150),
  taxId: z.string().regex(/^\d{11}$/, 'El RUC debe tener 11 dígitos'),
  email: z.union([z.email('Correo inválido'), z.literal('')]),
})

type CustomerValues = z.infer<typeof schema>

export function CustomerForm({ onDone }: { onDone: () => void }) {
  const create = useCreateCustomer()
  const { register, handleSubmit, formState } = useForm<CustomerValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', taxId: '', email: '' },
  })

  const submit = handleSubmit((values) =>
    create.mutate({ ...values, email: values.email || null }, { onSuccess: onDone }),
  )

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-4">
      <TextField
        label="Razón social"
        error={formState.errors.name?.message}
        {...register('name')}
      />
      <TextField
        label="RUC"
        inputMode="numeric"
        error={formState.errors.taxId?.message}
        {...register('taxId')}
      />
      <TextField
        label="Correo (opcional)"
        type="email"
        error={formState.errors.email?.message}
        {...register('email')}
      />
      {create.error && <Alert>{create.error.message}</Alert>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onDone}>
          Cancelar
        </Button>
        <Button type="submit" loading={create.isPending}>
          Guardar
        </Button>
      </div>
    </form>
  )
}
