'use client'

import { useState } from 'react'

// Udostępnia tylko sumę i link do strony. Bez zdjęcia i bez danych konta.
export default function ShareQuote({ pomieszczenie, miasto, min, max }) {
  const [msg, setMsg] = useState('')

  async function share() {
    const url = 'https://wycento.app/?utm_source=udostepnienie&utm_medium=wynik'
    const text = `Orientacyjny koszt remontu (${pomieszczenie}, ${miasto}): ${min.toLocaleString('pl-PL')} – ${max.toLocaleString('pl-PL')} zł. Policzone ze zdjęcia w WyceńTo.`
    try {
      if (navigator.share) {
        await navigator.share({ text, url })
        return
      }
      await navigator.clipboard.writeText(`${text} ${url}`)
      setMsg('Skopiowano ✓')
    } catch (err) {
      if (err?.name !== 'AbortError') setMsg('Nie udało się udostępnić')
    }
  }

  return (
    <button type="button" onClick={share} aria-live="polite" className="rounded-xl border border-line-strong px-5 py-3 text-sm font-semibold text-ink transition hover:bg-surface-2">
      {msg || 'Udostępnij wynik'}
    </button>
  )
}
