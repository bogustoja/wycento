'use client'

import { useState } from 'react'
import { widelki } from '../lib/kwota'

// Udostępnia tylko sumę i link do strony. Bez zdjęcia i bez danych konta.
export default function ShareQuote({ pomieszczenie, miasto, min, max, uk = false }) {
  const [msg, setMsg] = useState('')

  async function share() {
    const url = `https://wycento.app/${uk ? 'en' : ''}?utm_source=udostepnienie&utm_medium=wynik`
    const range = widelki(uk ? { rynek: 'uk' } : null, min, max)
    const text = uk
      ? `Estimated renovation cost (${pomieszczenie}, ${miasto}): ${range}. Worked out from a photo with WyceńTo.`
      : `Orientacyjny koszt remontu (${pomieszczenie}, ${miasto}): ${range}. Policzone ze zdjęcia w WyceńTo.`
    try {
      if (navigator.share) {
        await navigator.share({ text, url })
        return
      }
      await navigator.clipboard.writeText(`${text} ${url}`)
      setMsg(uk ? 'Copied ✓' : 'Skopiowano ✓')
    } catch (err) {
      if (err?.name !== 'AbortError') setMsg(uk ? 'Could not share' : 'Nie udało się udostępnić')
    }
  }

  return (
    <button type="button" onClick={share} aria-live="polite" className="rounded-xl border border-line-strong px-5 py-3 text-sm font-semibold text-ink transition hover:bg-surface-2">
      {msg || (uk ? 'Share result' : 'Udostępnij wynik')}
    </button>
  )
}
