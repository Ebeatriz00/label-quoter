import { expect, it } from 'vitest'
import { fitText } from './fitText'

it('breaks a title into lines on a tall label and keeps one line on a wide one', () => {
  expect(fitText('botella IPA 330 ml', 60, 80).lines.length).toBeGreaterThan(1)
  expect(fitText('botella IPA 330 ml', 400, 20).lines).toEqual(['botella IPA 330 ml'])
})

it('keeps every word and stays inside the box', () => {
  const { lines, fontSize } = fitText('Etiqueta posterior de granola con frutos secos', 90, 40)

  expect(lines.join(' ')).toBe('Etiqueta posterior de granola con frutos secos')
  expect(lines.length * fontSize).toBeLessThanOrEqual(40)
})
