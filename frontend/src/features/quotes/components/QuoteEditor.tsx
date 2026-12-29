import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { Alert } from '../../../shared/ui/Alert'
import { Card } from '../../../shared/ui/Card'
import type { RateBook } from '../../rate-book/api'
import { draftSchema, toFormValues, type DraftValues } from '../draftForm'
import { PriceDock } from '../studio/PriceDock'
import { SaveIndicator } from '../studio/SaveIndicator'
import { Studio } from '../studio/Studio'
import type { QuoteDetail } from '../types'
import { useAutosave } from '../useAutosave'
import { CostBreakdown } from './CostBreakdown'
import { LinePrices } from './LinePrices'
import { PriceDetail } from './PriceDetail'
import { PricingFields } from './PricingFields'
import { QuoteActions } from './QuoteActions'
import { QuoteHeader } from './QuoteHeader'
import { VersionsList } from './VersionsList'

export function QuoteEditor({ quote, rateBook }: { quote: QuoteDetail; rateBook: RateBook }) {
  const form = useForm<DraftValues>({
    resolver: zodResolver(draftSchema),
    defaultValues: toFormValues(quote),
    mode: 'onChange',
  })
  const values = useWatch({ control: form.control }) as DraftValues
  const readOnly = quote.status === 'Issued'
  const { status, error, retry } = useAutosave(quote.id, values, !readOnly)
  const { calculation } = quote
  const hasResults = calculation.lines.length > 0

  return (
    <FormProvider {...form}>
      <QuoteHeader quote={quote} />
      <form onSubmit={(event) => event.preventDefault()} noValidate className="grid gap-6">
        <Studio
          values={values}
          owner={quote.customer.name}
          rateBook={rateBook}
          readOnly={readOnly}
        />
        {status === 'error' && error && <Alert>{error.message}</Alert>}
        <div className="grid items-start gap-6 lg:grid-cols-3">
          <Card>
            <h2 className="mb-4 text-lg font-bold">Condiciones comerciales</h2>
            <fieldset disabled={readOnly}>
              <PricingFields />
            </fieldset>
          </Card>
          <PriceDetail calculation={calculation} />
          <VersionsList quote={quote} />
        </div>
        {hasResults && <LinePrices lines={calculation.lines} />}
        {hasResults && quote.canSeeCosts && <CostBreakdown calculation={calculation} />}
        <PriceDock
          calculation={calculation}
          status={!readOnly && <SaveIndicator status={status} onRetry={retry} />}
          action={<QuoteActions quote={quote} saved={status === 'saved'} />}
        />
      </form>
    </FormProvider>
  )
}
