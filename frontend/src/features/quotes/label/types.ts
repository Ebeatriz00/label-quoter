import type { Finishes, Substrate } from './substrate'

export type LabelDesign = {
  title: string
  owner: string
  width: number
  height: number
  substrate: Substrate
  finishes: Finishes
}
