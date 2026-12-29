import { LabelThumb } from '../features/quotes/label/LabelThumb'
import type { LabelDesign } from '../features/quotes/label/types'

const plain = { gloss: false, varnish: false, foil: false, dieCut: false }

const designs: LabelDesign[] = [
  {
    title: 'Granola de cacao',
    owner: 'Andes Natural',
    width: 90,
    height: 60,
    substrate: 'paper',
    finishes: { ...plain, gloss: true, dieCut: true },
  },
  {
    title: 'IPA Altiplano',
    owner: 'Cervecería Altiplano',
    width: 46,
    height: 60,
    substrate: 'metal',
    finishes: { ...plain, foil: true, varnish: true },
  },
  {
    title: 'Crema de noche',
    owner: 'Cosmética Pacífico',
    width: 60,
    height: 60,
    substrate: 'paper',
    finishes: { ...plain, dieCut: true, varnish: true },
  },
  {
    title: 'Frágil',
    owner: 'Distribuidora Lima Norte',
    width: 84,
    height: 60,
    substrate: 'thermal',
    finishes: plain,
  },
]

export function Showcase() {
  return (
    <div
      aria-hidden
      className="-mx-6 -rotate-6 overflow-visible bg-[#ead9a4] py-3 shadow-2xl lg:-mx-20 lg:py-5"
    >
      <div className="flex w-max animate-roll gap-3 lg:gap-5">
        {[...designs, ...designs].map((design, index) => (
          <LabelThumb key={index} design={design} className="h-24 w-auto lg:h-56" />
        ))}
      </div>
    </div>
  )
}
