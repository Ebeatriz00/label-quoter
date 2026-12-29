export type Substrate = 'paper' | 'thermal' | 'clear' | 'metal'

export type Finishes = { gloss: boolean; varnish: boolean; foil: boolean; dieCut: boolean }

export const substrateOf = (materialName = ''): Substrate => {
  if (/transparente/i.test(materialName)) return 'clear'
  if (/metalizado/i.test(materialName)) return 'metal'
  if (/t[ée]rmico/i.test(materialName)) return 'thermal'
  return 'paper'
}

export const finishesOf = (names: string[]): Finishes => {
  const includes = (pattern: RegExp) => names.some((name) => pattern.test(name))
  return {
    gloss: includes(/laminado/i),
    varnish: includes(/barniz/i),
    foil: includes(/stamping/i),
    dieCut: includes(/troquel/i),
  }
}
