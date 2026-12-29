export const VIEW = { width: 1000, height: 600 }
export const COIN_DIAMETER_MM = 25.5
export const MIN_MM = 5
export const MAX_MM = 1000

const FIT = { width: 460, height: 330 }
const MAX_SCALE = 5.5
const MIN_GRID_PX = 12
const GRID_STEPS_MM = [1, 10, 100]

export type Frame = { scale: number; x: number; y: number }
export type Size = { width: number; height: number }
export type Edge = 'right' | 'bottom' | 'corner'

export function frameFor({ width, height }: Size): Frame {
  const scale = Math.min(FIT.width / width, FIT.height / height, MAX_SCALE)
  return {
    scale,
    x: (VIEW.width - width * scale) / 2,
    y: (VIEW.height - height * scale) / 2,
  }
}

export const gridStep = (scale: number) =>
  GRID_STEPS_MM.find((step) => step * scale >= MIN_GRID_PX) ?? GRID_STEPS_MM.at(-1)!

const toMillimetres = (value: number) => Math.min(MAX_MM, Math.max(MIN_MM, Math.round(value)))

export const resize = (start: Size, edge: Edge, deltaX: number, deltaY: number): Size => ({
  width: edge === 'bottom' ? start.width : toMillimetres(start.width + deltaX),
  height: edge === 'right' ? start.height : toMillimetres(start.height + deltaY),
})
