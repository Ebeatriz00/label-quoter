import { expect, it } from 'vitest'
import { COIN_DIAMETER_MM, frameFor, gridStep, resize, VIEW } from './frame'

it.each([
  [60, 45],
  [5, 5],
  [1000, 1000],
  [1000, 5],
  [5, 1000],
])('centres a %d x %d mm label inside the mat', (width, height) => {
  const { scale, x, y } = frameFor({ width, height })

  expect(x).toBeGreaterThan(0)
  expect(y).toBeGreaterThan(0)
  expect(x + width * scale).toBeCloseTo(VIEW.width - x)
  expect(y + height * scale).toBeCloseTo(VIEW.height - y)
})

it('draws small labels smaller than the coin instead of zooming in', () => {
  const { scale } = frameFor({ width: 10, height: 10 })

  expect(COIN_DIAMETER_MM * scale).toBeLessThan(VIEW.height / 3)
})

it('uses wider grid squares for larger labels', () => {
  expect(gridStep(5.5)).toBe(10)
  expect(gridStep(0.33)).toBe(100)
})

it('resizes only the dragged edge and stays within the printable limits', () => {
  const start = { width: 60, height: 45 }

  expect(resize(start, 'right', 10.4, 99)).toEqual({ width: 70, height: 45 })
  expect(resize(start, 'bottom', 99, 5)).toEqual({ width: 60, height: 50 })
  expect(resize(start, 'corner', -500, 5000)).toEqual({ width: 5, height: 1000 })
})
