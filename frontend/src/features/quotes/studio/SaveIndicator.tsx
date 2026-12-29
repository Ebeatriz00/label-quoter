import { CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'
import type { SaveStatus } from '../useAutosave'

const states = {
  saved: { icon: CircleCheck, text: 'Guardado', className: 'text-emerald-700' },
  saving: { icon: LoaderCircle, text: 'Calculando', className: 'text-muted' },
  invalid: { icon: CircleAlert, text: 'Faltan datos', className: 'text-amber-800' },
  error: { icon: CircleAlert, text: 'No se guardó', className: 'text-red-700' },
}

export function SaveIndicator({ status, onRetry }: { status: SaveStatus; onRetry: () => void }) {
  const { icon: Icon, text, className } = states[status]

  return (
    <span className={`flex items-center gap-1.5 text-xs font-medium ${className}`}>
      <Icon className={`size-3.5 ${status === 'saving' ? 'animate-spin' : ''}`} aria-hidden />
      <span role="status">{text}</span>
      {status === 'error' && (
        <button type="button" className="underline underline-offset-2" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </span>
  )
}
