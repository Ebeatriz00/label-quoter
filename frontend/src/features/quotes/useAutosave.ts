import { useEffect, useRef, useState } from 'react'
import { draftSchema, toSaveInput, type DraftValues } from './draftForm'
import { useSaveDraft } from './hooks'

const DELAY_MS = 500

export type SaveStatus = 'saved' | 'saving' | 'invalid' | 'error'

const serialize = (values: DraftValues) => {
  const parsed = draftSchema.safeParse(values)
  return parsed.success ? JSON.stringify(toSaveInput(parsed.data)) : null
}

export function useAutosave(quoteId: string, values: DraftValues, enabled: boolean) {
  const { mutate, isPending, error, reset } = useSaveDraft(quoteId)
  const draft = serialize(values)
  const [saved, setSaved] = useState(draft)
  const [failed, setFailed] = useState<string | null>(null)
  const unsaved = enabled && draft !== null && draft !== saved
  const latest = useRef({ draft, unsaved })

  useEffect(() => {
    latest.current = { draft, unsaved }
  })

  useEffect(() => {
    if (!unsaved || isPending || draft === failed) return
    const timer = setTimeout(
      () =>
        mutate(JSON.parse(draft), {
          onSuccess: () => setSaved(draft),
          onError: () => setFailed(draft),
        }),
      DELAY_MS,
    )
    return () => clearTimeout(timer)
  }, [draft, failed, isPending, mutate, unsaved])

  useEffect(
    () => () => {
      if (latest.current.unsaved && latest.current.draft) mutate(JSON.parse(latest.current.draft))
    },
    [mutate],
  )

  const retry = () => {
    reset()
    setFailed(null)
  }

  const status: SaveStatus =
    draft === null ? 'invalid' : !unsaved ? 'saved' : draft === failed ? 'error' : 'saving'

  return { status, error, retry }
}
