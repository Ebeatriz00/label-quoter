import { z } from 'zod'
import type { QuoteDetail, SaveDraftInput } from './types'

const required = { error: 'Requerido' }

const lineSchema = z
  .object({
    description: z.string().trim().min(1, 'Requerido').max(150),
    materialId: z.string().min(1, 'Selecciona un material'),
    quantity: z.number(required).int('Debe ser entero').min(1, 'Mínimo 1'),
    widthMm: z.number(required).min(5, 'Mínimo 5 mm').max(1000, 'Máximo 1000 mm'),
    heightMm: z.number(required).min(5, 'Mínimo 5 mm').max(1000, 'Máximo 1000 mm'),
    optionalChargeIds: z.array(z.string()),
    isManual: z.boolean(),
    manualSquareMeters: z.number().optional(),
    manualReason: z.string(),
  })
  .superRefine((line, ctx) => {
    if (!line.isManual) return
    if (!line.manualSquareMeters || line.manualSquareMeters <= 0)
      ctx.addIssue({
        code: 'custom',
        path: ['manualSquareMeters'],
        message: 'Ingresa los m² facturables',
      })
    if (!line.manualReason.trim())
      ctx.addIssue({ code: 'custom', path: ['manualReason'], message: 'Indica el motivo' })
  })

export const draftSchema = z
  .object({
    lines: z.array(lineSchema).min(1, 'Agrega al menos una línea'),
    mode: z.enum(['Markup', 'Margin', 'Manual']),
    value: z.number(required).min(0, 'No puede ser negativo'),
    discountPercent: z.number(required).min(0, 'Mínimo 0').max(100, 'Máximo 100'),
  })
  .refine((draft) => draft.mode !== 'Margin' || draft.value < 100, {
    path: ['value'],
    message: 'El margen debe ser menor a 100 %',
  })

export type DraftValues = z.infer<typeof draftSchema>
export type LineValues = DraftValues['lines'][number]

export const emptyLine = (materialId = '', description = ''): LineValues => ({
  description,
  materialId,
  quantity: 1000,
  widthMm: 50,
  heightMm: 50,
  optionalChargeIds: [],
  isManual: false,
  manualSquareMeters: undefined,
  manualReason: '',
})

export const toFormValues = (quote: QuoteDetail): DraftValues => ({
  ...quote.terms,
  lines: quote.lines.map((line) => ({
    ...line,
    isManual: line.manualSquareMeters !== null,
    manualSquareMeters: line.manualSquareMeters ?? undefined,
    manualReason: line.manualReason ?? '',
  })),
})

export const toSaveInput = ({ lines, ...terms }: DraftValues): SaveDraftInput => ({
  ...terms,
  lines: lines.map(({ isManual, manualSquareMeters, manualReason, ...line }) => ({
    ...line,
    manualSquareMeters: isManual ? (manualSquareMeters ?? null) : null,
    manualReason: isManual ? manualReason : null,
  })),
})

export const toNumber = (value: string) => (value === '' ? undefined : Number(value))
