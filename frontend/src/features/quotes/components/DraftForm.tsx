import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useFieldArray, useForm } from 'react-hook-form'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { Card } from '../../../shared/ui/Card'
import type { RateBook } from '../../rate-book/api'
import { draftSchema, emptyLine, toFormValues, toSaveInput, type DraftValues } from '../draftForm'
import { useSaveDraft } from '../hooks'
import type { QuoteDetail } from '../types'
import { LineFields } from './LineFields'
import { PricingFields } from './PricingFields'

export function DraftForm({ quote, rateBook }: { quote: QuoteDetail; rateBook: RateBook }) {
  const readOnly = quote.status === 'Issued'
  const save = useSaveDraft(quote.id)
  const form = useForm<DraftValues>({
    resolver: zodResolver(draftSchema),
    defaultValues: toFormValues(quote),
  })
  const lines = useFieldArray({ control: form.control, name: 'lines' })

  const submit = form.handleSubmit((values) =>
    save.mutate(toSaveInput(values), { onSuccess: () => form.reset(values) }),
  )

  return (
    <FormProvider {...form}>
      <form onSubmit={submit} noValidate>
        <fieldset disabled={readOnly} className="flex flex-col gap-6">
          <Card className="flex flex-col gap-4">
            <h2 className="font-semibold">Especificación</h2>
            {lines.fields.map((field, index) => (
              <LineFields
                key={field.id}
                index={index}
                rateBook={rateBook}
                onRemove={
                  !readOnly && lines.fields.length > 1 ? () => lines.remove(index) : undefined
                }
              />
            ))}
            {form.formState.errors.lines?.root && (
              <Alert>{form.formState.errors.lines.root.message}</Alert>
            )}
            {!readOnly && (
              <Button
                type="button"
                variant="secondary"
                className="self-start"
                onClick={() => lines.append(emptyLine(rateBook.materials[0]?.id))}
              >
                Agregar línea
              </Button>
            )}
          </Card>
          <Card className="flex flex-col gap-4">
            <h2 className="font-semibold">Condiciones comerciales</h2>
            <PricingFields />
          </Card>
          {save.error && <Alert>{save.error.message}</Alert>}
          {!readOnly && (
            <div className="flex items-center justify-end gap-3">
              {form.formState.isDirty && (
                <span className="text-sm text-amber-700">Cambios sin guardar</span>
              )}
              <Button type="submit" loading={save.isPending}>
                Guardar y calcular
              </Button>
            </div>
          )}
        </fieldset>
      </form>
    </FormProvider>
  )
}
