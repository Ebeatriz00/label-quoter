import { cn } from '../../../shared/ui/cn'
import { substrateOf } from '../label/substrate'

const textures = {
  paper: 'bg-white',
  thermal: 'bg-[repeating-linear-gradient(90deg,#14222e_0_2px,#fff_2px_5px)]',
  clear: 'bg-[repeating-conic-gradient(#cfdae2_0_25%,#fff_0_50%)] bg-size-[10px_10px]',
  metal: 'bg-[linear-gradient(135deg,#e8edf0,#a4b1bb_35%,#fff_50%,#8494a0)]',
}

export function Swatch({ material, className }: { material: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        'block rounded border border-black/15',
        textures[substrateOf(material)],
        className,
      )}
    />
  )
}
