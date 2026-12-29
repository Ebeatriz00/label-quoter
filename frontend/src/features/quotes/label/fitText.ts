const GLYPH_WIDTH = 0.66
const LINE_HEIGHT = 1
const MAX_LINES = 3

export type FittedText = { lines: string[]; fontSize: number }

const wrap = (words: string[], limit: number) =>
  words.reduce<string[]>((lines, word) => {
    const last = lines.at(-1)
    if (last !== undefined && last.length + word.length + 1 <= limit)
      return [...lines.slice(0, -1), `${last} ${word}`]
    return [...lines, word]
  }, [])

const longest = (lines: string[]) => Math.max(...lines.map((line) => line.length))

export function fitText(text: string, width: number, height: number): FittedText {
  const words = text.trim().split(/\s+/)
  const limits = Array.from({ length: text.length }, (_, index) => index + 1)

  return limits
    .map((limit) => wrap(words, limit))
    .filter((lines) => lines.length <= MAX_LINES)
    .map((lines) => ({
      lines,
      fontSize: Math.min(
        width / (longest(lines) * GLYPH_WIDTH),
        height / (lines.length * LINE_HEIGHT),
      ),
    }))
    .reduce((best, option) => (option.fontSize > best.fontSize ? option : best), {
      lines: [text],
      fontSize: 0,
    })
}
