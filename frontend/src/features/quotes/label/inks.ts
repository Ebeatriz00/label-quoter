import type { Substrate } from './substrate'

export type Inks = { base: string; shape: string; text: string }

const KEY = '#14222e'

const combinations: Inks[] = [
  { base: '#ffd400', shape: '#e5007e', text: KEY },
  { base: '#8fd8f2', shape: '#e5007e', text: KEY },
  { base: '#f7b6d3', shape: '#00a4dc', text: KEY },
  { base: '#ffffff', shape: '#e5007e', text: KEY },
]

const foilInks: Inks = { base: KEY, shape: '#e5007e', text: '#ffffff' }

const hash = (text: string) => [...text].reduce((sum, char) => sum + char.charCodeAt(0), 0)

export const inksFor = (seed: string, substrate: Substrate, foil: boolean): Inks => {
  if (substrate === 'thermal') return { base: '#ffffff', shape: KEY, text: KEY }
  if (foil && substrate === 'paper') return foilInks
  const inks = combinations[hash(seed) % combinations.length]
  return substrate === 'paper' ? inks : { ...inks, base: 'none' }
}
