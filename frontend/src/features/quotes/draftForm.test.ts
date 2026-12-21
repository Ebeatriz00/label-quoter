import { expect, it } from 'vitest'
import { draftSchema, emptyLine, toSaveInput } from './draftForm'

const draft = (line = {}) => ({
  lines: [{ ...emptyLine('m1'), description: 'Etiqueta', ...line }],
  mode: 'Markup' as const,
  value: 30,
  discountPercent: 0,
})

it('drops manual consumption when the line is calculated', () => {
  const input = toSaveInput(draft({ manualSquareMeters: 12, manualReason: 'x' }))

  expect(input.lines[0]).toMatchObject({ manualSquareMeters: null, manualReason: null })
})

it('requires square meters and reason for manual consumption', () => {
  const result = draftSchema.safeParse(draft({ isManual: true }))

  expect(result.success).toBe(false)
  expect(result.error?.issues.map((i) => i.path.at(-1))).toEqual([
    'manualSquareMeters',
    'manualReason',
  ])
})

it('rejects margins of one hundred percent or more', () => {
  const result = draftSchema.safeParse({ ...draft(), mode: 'Margin', value: 100 })

  expect(result.error?.issues[0].path).toEqual(['value'])
})
