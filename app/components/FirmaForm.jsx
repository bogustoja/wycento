'use client'

import { useState } from 'react'
import { FIRMA_COOKIE, KOREKTA_MIN, KOREKTA_MAX, parseFirma } from '../lib/firma'

function readCookie() {
  const row = document.cookie.split('; ').find((c) => c.startsWith(`${FIRMA_COOKIE}=`))
  try { return parseFirma(row ? decodeURIComponent(row.slice(FIRMA_COOKIE.length + 1)) : '') } catch { return parseFirma('') }
}

const input = 'w-full rounded-xl border border-line-strong bg-bg px-4 py-3 text-base text-ink placeholder:text-muted focus:border-accent-2 focus:outline-none'

// Renderowany dopiero po wczytaniu panelu (tylko w przeglądarce), więc może od razu czytać ciasteczko.
export default function FirmaForm() {
  const [f, setF] = useState(readCookie)
  const [saved, setSaved] = useState(false)
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setSaved(false) }

  function save(e) {
    e.preventDefault()
    const clean = parseFirma(JSON.stringify(f))
    document.cookie = `${FIRMA_COOKIE}=${encodeURIComponent(JSON.stringify(clean))}; path=/; max-age=31536000; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`
    setF(clean)
    setSaved(true)
  }

  return (
    <form onSubmit={save} className="mb-8 rounded-3xl border border-line bg-surface p-6">
      <h2 className="text-xl font-bold text-ink">Twoja firma na PDF</h2>
      <p className="mt-1 mb-5 max-w-2xl text-sm text-muted">
        Dla ekip: nazwa i kontakt trafią na górę raportu, a korekta zmieni wszystkie ceny w PDF. Zostaw puste, jeśli wyceniasz własny remont.
      </p>
      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_9rem]">
        <label className="text-sm text-ink-2">
          <span className="mb-1.5 block">Nazwa firmy</span>
          <input className={input} value={f.nazwa} onChange={set('nazwa')} maxLength={60} autoComplete="organization" />
        </label>
        <label className="text-sm text-ink-2">
          <span className="mb-1.5 block">Telefon lub e-mail</span>
          <input className={input} value={f.kontakt} onChange={set('kontakt')} maxLength={90} />
        </label>
        <label className="text-sm text-ink-2">
          <span className="mb-1.5 block">Korekta cen (%)</span>
          <input className={input} type="number" inputMode="numeric" min={KOREKTA_MIN} max={KOREKTA_MAX} step={1} value={f.korekta} onChange={set('korekta')} />
        </label>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" className="rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-hover">Zapisz</button>
        <span role="status" className="text-sm text-muted">{saved ? 'Zapisane ✓ Pobierz PDF, żeby zobaczyć efekt.' : 'Zapisuje się tylko w tej przeglądarce.'}</span>
      </div>
    </form>
  )
}
