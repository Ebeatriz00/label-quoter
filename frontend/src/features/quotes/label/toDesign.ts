import type { RateBook } from '../../rate-book/api'
import type { DraftLine } from '../types'
import { finishesOf, substrateOf } from './substrate'
import type { LabelDesign } from './types'

type DesignSource = Pick<
  DraftLine,
  'description' | 'materialId' | 'widthMm' | 'heightMm' | 'optionalChargeIds'
>

const MIN_MM = 5
const MAX_MM = 1000

const drawable = (value: number | undefined) =>
  value !== undefined && value >= MIN_MM && value <= MAX_MM

const titleOf = (description: string) => {
  const title = description.trim().replace(/^etiqueta\s+(?=\D)/i, '') || 'Etiqueta'
  return title[0].toUpperCase() + title.slice(1)
}

export function toDesign(
  line: DesignSource,
  owner: string,
  rateBook: RateBook,
): LabelDesign | null {
  if (!drawable(line.widthMm) || !drawable(line.heightMm)) return null

  return {
    title: titleOf(line.description),
    owner,
    width: line.widthMm,
    height: line.heightMm,
    substrate: substrateOf(rateBook.materials.find((m) => m.id === line.materialId)?.name),
    finishes: finishesOf(
      rateBook.charges.filter((c) => line.optionalChargeIds.includes(c.id)).map((c) => c.name),
    ),
  }
}
